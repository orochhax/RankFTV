# ARQUIVO FICTICIO PROPOSITALMENTE VULNERAVEL PARA AUDITORIA DEVSECOPS
provider "aws" {
  region     = "us-east-1"
  access_key = "AKIAFAKEEXEMPLOVAZADO1234"
  secret_key = "segredo-ficticio-hardcoded-nunca-fazer-isso"
}

resource "aws_s3_bucket" "documentos_clientes" {
  bucket = "novapay-documentos-clientes-raw"
}

resource "aws_s3_bucket_acl" "documentos_publico" {
  bucket = aws_s3_bucket.documentos_clientes.id
  acl    = "public-read"
}

resource "aws_security_group" "sg_aberto" {
  name        = "novapay-sg-permissivo"
  description = "Libera tudo para agilizar deploy"
  ingress {
    from_port   = 0
    to_port     = 65535
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_db_instance" "postgres_prod" {
  identifier          = "novapay-db-prod"
  engine              = "postgres"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "admin"
  password            = "NovaPay2026!"
  publicly_accessible = true
  storage_encrypted   = false
  skip_final_snapshot = true
}
