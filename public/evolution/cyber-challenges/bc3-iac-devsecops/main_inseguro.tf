# Desafio Bootcamp 3 — Terraform Inseguro (Ficticio)
resource "aws_s3_bucket" "relatorios" {
  bucket = "empresa-relatorios-financeiros-publico"
}
resource "aws_security_group" "web_sg" {
  name = "allow-all-web"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
resource "aws_db_instance" "mysql" {
  engine              = "mysql"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  username            = "root"
  password            = "SenhaFraca123!"
  publicly_accessible = true
  storage_encrypted   = false
}
