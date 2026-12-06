import fs from "node:fs";
import path from "node:path";

const scriptDir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const root = path.resolve(scriptDir, "..");

function writeAsset(relPath, content) {
  const fullPath = path.resolve(root, "public", relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const text = typeof content === "string" ? content : `${JSON.stringify(content, null, 2)}\n`;
  fs.writeFileSync(fullPath, text, "utf8");
}

// ============================================================================
// 4 PROJETOS DE PORTFÓLIO (public/evolution/cyber-projects/...)
// ============================================================================

// Projeto 1: cyber-novapay-zero-trust
writeAsset("evolution/cyber-projects/cyber-novapay-zero-trust/topologia_atual_novapay.json", {
  empresa: "NovaPay Pagamentos Digitais (Dados 100% Fictícios)",
  ambiente: "producao-legado",
  vpc: {
    id: "vpc-0f91novapay001",
    cidr: "10.0.0.0/16",
    subnets: [
      { id: "subnet-publica-unica", cidr: "10.0.1.0/24", mapPublicIpOnLaunch: true, recursos: ["ec2-web-api-01", "rds-postgres-prod", "bastion-esquecido"] },
    ],
  },
  recursosExpostos: [
    { nome: "ec2-web-api-01", ipPublico: "198.51.100.14", portasAbertas: [22, 80, 443, 8080], observacao: "SSH aberto para 0.0.0.0/0 com login root habilitado" },
    { nome: "rds-postgres-prod", endpointPublico: true, porta: 5432, origemPermitida: "0.0.0.0/0", observacao: "Banco com dados cadastrais de 48.000 clientes acessível na internet" },
    { nome: "bastion-esquecido", ipPublico: "198.51.100.89", portasAbertas: [22, 23], observacao: "Servidor de testes legado com Telnet ativo e sem atualização há 14 meses" },
  ],
});

writeAsset("evolution/cyber-projects/cyber-novapay-zero-trust/regras_firewall_atuais.csv", [
  "regra_id,recurso,direcao,protocolo,porta,origem,acao,observacao",
  "SG-01,ec2-web-api-01,INBOUND,TCP,22,0.0.0.0/0,ALLOW,Acesso SSH liberado para toda a internet",
  "SG-02,ec2-web-api-01,INBOUND,TCP,80,0.0.0.0/0,ALLOW,HTTP sem redirecionamento obrigatorio para HTTPS",
  "SG-03,ec2-web-api-01,INBOUND,TCP,8080,0.0.0.0/0,ALLOW,Painel interno de debug exposto publicamente",
  "SG-04,rds-postgres-prod,INBOUND,TCP,5432,0.0.0.0/0,ALLOW,Banco de dados de producao aberto ao mundo",
  "SG-05,bastion-esquecido,INBOUND,TCP,23,0.0.0.0/0,ALLOW,Protocolo Telnet em texto aberto",
  "SG-06,todos,OUTBOUND,ALL,ALL,0.0.0.0/0,ALLOW,Saida irrestrita sem filtragem ou NAT Gateway",
].join("\n") + "\n");

writeAsset("evolution/cyber-projects/cyber-novapay-zero-trust/sshd_config_producao.conf", [
  "# Arquivo ficticio do servidor ec2-web-api-01 (PROPOSITALMENTE INSEGURO)",
  "Port 22",
  "Protocol 2",
  "PermitRootLogin yes",
  "PasswordAuthentication yes",
  "PermitEmptyPasswords no",
  "MaxAuthTries 12",
  "X11Forwarding yes",
  "ClientAliveInterval 0",
  "LogLevel QUIET",
].join("\n") + "\n");

writeAsset("evolution/cyber-projects/cyber-novapay-zero-trust/checklist_zero_trust.json", {
  framework: "NovaPay Zero-Trust Baseline (Redes + Linux + AWS VPC)",
  controlesObrigatorios: [
    { id: "ZT-01", severidade: "CRITICO", regra: "Isolar banco de dados em subnet privada sem IP público", impactoNegocio: "Evita acesso direto externo e vazamento massivo sob LGPD" },
    { id: "ZT-02", severidade: "CRITICO", regra: "Remover 0.0.0.0/0 de SSH (22), Telnet (23) e bancos (3306/5432)", impactoNegocio: "Bloqueia ataques automatizados de força bruta e sequestro de servidor" },
    { id: "ZT-03", severidade: "ALTO", regra: "Encadear Security Groups (ALB -> App -> DB) pelo menor privilégio", impactoNegocio: "Impede movimentação lateral caso um componente seja comprometido" },
    { id: "ZT-04", severidade: "ALTO", regra: "Endurecer sshd_config (PermitRootLogin no, PasswordAuthentication no, LogLevel VERBOSE)", impactoNegocio: "Elimina roubo de senha administrativa e garante trilha de auditoria" },
    { id: "ZT-05", severidade: "MEDIO", regra: "Substituir acesso SSH exposto por AWS Systems Manager Session Manager", impactoNegocio: "Reduz superfície de ataque a zero na camada administrativa" },
  ],
});

// Projeto 2: cyber-devsecops-porteira
writeAsset("evolution/cyber-projects/cyber-devsecops-porteira/infra_insegura.tf", `# ARQUIVO FICTICIO PROPOSITALMENTE VULNERAVEL PARA AUDITORIA DEVSECOPS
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
`);

writeAsset("evolution/cyber-projects/cyber-devsecops-porteira/Dockerfile.raw", `# DOCKERFILE FICTICIO PROPOSITALMENTE INSEGURO
FROM python:latest
WORKDIR /app
ENV AWS_SECRET_ACCESS_KEY="segredo-ficticio-exposto-na-imagem"
ENV DB_PASSWORD="NovaPay2026!"
COPY . .
RUN pip install -r requirements.txt
USER root
EXPOSE 8000
CMD ["python", "app.py"]
`);

writeAsset("evolution/cyber-projects/cyber-devsecops-porteira/github_actions_raw.yml", `name: Deploy Sem Validacao (INSEGURO)
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Subir direto em producao sem testes nem scanners
        run: echo "Deploying direto sem Checkov, Trivy ou Bandit!"
`);

writeAsset("evolution/cyber-projects/cyber-devsecops-porteira/politicas_gate_devsecops.json", {
  nome: "Politica Porteira Fechada DevSecOps",
  bloqueioAutomaticoPullRequest: true,
  gatesObrigatorios: [
    { ferramenta: "Checkov", alvo: "Terraform (*.tf)", criterioFalha: "Qualquer falha em criptografia, acesso publico S3/RDS, SG 0.0.0.0/0 ou segredo hardcoded" },
    { ferramenta: "Trivy", alvo: "Dockerfile e imagem container", criterioFalha: "Vulnerabilidades HIGH ou CRITICAL e execucao como usuario root" },
    { ferramenta: "Bandit", alvo: "Codigo Python (*.py)", criterioFalha: "Severidade HIGH/MEDIUM (credenciais fixas, shell=True inseguro, eval/exec)" },
  ],
});

// Projeto 3: cyber-auditor-cspm-python
writeAsset("evolution/cyber-projects/cyber-auditor-cspm-python/iam_usuarios_politicas.json", {
  contaId: "111122223333",
  dataColeta: "2027-03-18",
  rootAccount: { mfaAtivo: false, chavesAcessoAtivas: 1 },
  usuarios: [
    { nome: "carlos-admin-antigo", mfaAtivo: false, diasSemLogin: 192, chaveIdadeDias: 245, politicas: [{ Effect: "Allow", Action: "*", Resource: "*" }] },
    { nome: "deploy-ci-bot", mfaAtivo: false, diasSemLogin: 2, chaveIdadeDias: 140, politicas: [{ Effect: "Allow", Action: ["s3:*", "iam:PassRole"], Resource: "*" }] },
    { nome: "estagiario-temp", mfaAtivo: false, diasSemLogin: 98, chaveIdadeDias: 112, politicas: [{ Effect: "Allow", Action: "rds:*", Resource: "*" }] },
    { nome: "ana-auditora", mfaAtivo: true, diasSemLogin: 1, chaveIdadeDias: 25, politicas: [{ Effect: "Allow", Action: ["s3:GetObject", "cloudtrail:LookupEvents"], Resource: "arn:aws:s3:::novapay-audit/*" }] },
  ],
});

writeAsset("evolution/cyber-projects/cyber-auditor-cspm-python/s3_buckets_audit.json", {
  buckets: [
    { nome: "novapay-notas-fiscais-clientes", publicAccessBlock: false, aclPublica: true, criptografiaAtiva: false, versionamento: false, contemDadosLGPD: true },
    { nome: "novapay-backups-db", publicAccessBlock: false, aclPublica: false, criptografiaAtiva: false, versionamento: false, contemDadosLGPD: true },
    { nome: "novapay-assets-site", publicAccessBlock: true, aclPublica: false, criptografiaAtiva: true, versionamento: true, contemDadosLGPD: false },
  ],
});

writeAsset("evolution/cyber-projects/cyber-auditor-cspm-python/cloudtrail_anomalias.json", {
  trilhaMultiRegiaoAtiva: false,
  eventos: [
    { timestamp: "2027-03-15T03:14:22Z", eventName: "ConsoleLogin", user: "root", mfaUsed: "No", sourceIP: "203.0.113.77", risco: "CRITICO" },
    { timestamp: "2027-03-16T22:41:09Z", eventName: "DeleteTrail", user: "carlos-admin-antigo", mfaUsed: "No", sourceIP: "198.51.100.201", risco: "CRITICO" },
    { timestamp: "2027-03-17T01:08:55Z", eventName: "CreateAccessKey", user: "deploy-ci-bot", targetUser: "estagiario-temp", sourceIP: "203.0.113.77", risco: "ALTO" },
    { timestamp: "2027-03-17T14:20:00Z", eventName: "ListBuckets", user: "ana-auditora", mfaUsed: "Yes", sourceIP: "192.0.2.15", risco: "NORMAL" },
  ],
});

writeAsset("evolution/cyber-projects/cyber-auditor-cspm-python/cis_regras_score.json", {
  notaInicial: 100,
  regras: [
    { codigo: "CIS-1.5", titulo: "Conta Root sem MFA ativo", severidade: "CRITICO", penalidade: 20, traducaoLeiga: "A chave-mestra do cofre da nuvem nao tem verificacao em duas etapas." },
    { codigo: "CIS-1.4", titulo: "Conta Root com Access Key ativa", severidade: "CRITICO", penalidade: 15, traducaoLeiga: "Existe uma senha automatica com poder total circulando sem necessidade." },
    { codigo: "CIS-1.16", titulo: "Politica IAM com permissao total '*:*'", severidade: "CRITICO", penalidade: 12, traducaoLeiga: "Um usuario pode apagar bancos, criar servidores e copiar qualquer dado sem bloqueio." },
    { codigo: "CIS-1.14", titulo: "Chave de acesso sem rotacao ha mais de 90 dias", severidade: "ALTO", penalidade: 8, traducaoLeiga: "Chaves antigas aumentam a chance de credenciais vazadas continuarem funcionando." },
    { codigo: "CIS-1.12", titulo: "Usuario inativo ha mais de 90 dias com acesso ativo", severidade: "ALTO", penalidade: 7, traducaoLeiga: "Contas esquecidas sao alvo preferido de invasores por ninguem monitorar." },
    { codigo: "CIS-2.1.5", titulo: "Bucket S3 com acesso publico ou sem Public Access Block", severidade: "CRITICO", penalidade: 18, traducaoLeiga: "Documentos e notas fiscais de clientes podem ser baixados por qualquer pessoa na internet." },
    { codigo: "CIS-2.1.1", titulo: "Bucket S3 com dados LGPD sem criptografia", severidade: "ALTO", penalidade: 8, traducaoLeiga: "Dados sensiveis estao armazenados sem protecao criptografica em repouso." },
    { codigo: "CIS-3.1", titulo: "CloudTrail multi-regiao desativado ou apagado (DeleteTrail)", severidade: "CRITICO", penalidade: 15, traducaoLeiga: "As cameras de seguranca da nuvem foram desligadas — impossivel auditar invasoes." },
    { codigo: "CIS-3.6", titulo: "Login no console AWS sem MFA", severidade: "ALTO", penalidade: 7, traducaoLeiga: "Entrada administrativa feita apenas com usuario e senha simples." },
  ],
});

// Projeto 4: cyber-arquitetura-ia-arb
writeAsset("evolution/cyber-projects/cyber-arquitetura-ia-arb/briefing_ceo_cto_novapay.md", `# Briefing Executivo — Comitê de Arquitetura (ARB) NovaPay

**Solicitantes:** CEO e CTO (NovaPay — Caso Fictício)
**Objetivo:** Lançar em 30 dias o módulo **NovaPay Copilot**, um assistente de IA conectado aos contratos, faturas e histórico de clientes para reduzir em 40% o tempo de atendimento do suporte.

## Restrições de Negócio
1. **Orçamento mensal AWS alvo:** até US$ 1.800/mês na fase inicial (incluindo inferência de IA e banco de dados).
2. **Disponibilidade exigida:** operação 24/7 sem parada se uma Zona de Disponibilidade (AZ) da AWS falhar.
3. **Conformidade obrigatória:** LGPD rigorosa — CPFs, dados bancários e telefones de clientes NÃO podem ser enviados em texto aberto para provedores externos de LLM nem salvos em logs sem mascaramento.
4. **Decisão esperada de você (Arquiteto de Segurança):**
   - Não queremos apenas um "não pode subir".
   - Queremos o parecer formal de ARB (**Aprovado com Condições Bloqueantes**), a Matriz STRIDE (Cloud + IA), a arquitetura alvo AWS Multi-AZ e o ADR equilibrando Segurança x Custo x Prazo.
`);

writeAsset("evolution/cyber-projects/cyber-arquitetura-ia-arb/arquitetura_proposta_raw.json", {
  nomeProjeto: "NovaPay Copilot IA (Proposta Inicial do Time Dev — Com Falhas)",
  camadas: {
    frontend: { hospedagem: "S3 Publico sem CloudFront/WAF", observacao: "Chave da API da LLM embutida no bundle JavaScript do navegador" },
    backend: { hospedagem: "1 unica instancia EC2 t3.large em subnet publica (Single-AZ)", autenticacao: "Token estatico compartilhado entre atendentes" },
    bancoDados: { tipo: "RDS PostgreSQL Single-AZ em subnet publica sem criptografia KMS", observacao: "Contem CPF, nome completo, limite de credito e extrato" },
    moduloIA: { fluxo: "Envia o prompt livre do usuario + linha inteira do banco (com CPF e cartao) direto para API externa sem filtro", guardrails: false, limiteCustoMensal: false },
    observabilidade: { cloudtrail: false, cloudwatchLogs: "Imprime payload completo com CPF no console para facilitar debug" },
  },
});

writeAsset("evolution/cyber-projects/cyber-arquitetura-ia-arb/inventario_dados_lgpd_ia.csv", [
  "ativo_dado,classificacao_lgpd,origem,pode_ir_para_llm_externa,impacto_vazamento",
  "CPF e RG do cliente,Dado Pessoal Sensivel/Restrito,RDS PostgreSQL,NAO (mascarar antes),Multa LGPD + fraude de identidade",
  "Numero de cartao e limite bancario,Financeiro Critico (PCI/LGPD),RDS PostgreSQL,NAO (nunca enviar),Prejuizo financeiro direto e bloqueio regulatorios",
  "Nome e telefone de contato,Dado Pessoal,RDS PostgreSQL,Somente anonimizado/tokenizado,Engenharia social e phishing contra clientes",
  "Perguntas frequentes e politicas publicas,Publico,S3 Knowledge Base,SIM,Baixo impacto",
  "Prompt de sistema e chaves de API,Segredo Corporativo,Secrets Manager,NAO,Sequestro de conta e estouro de fatura de IA",
].join("\n") + "\n");

writeAsset("evolution/cyber-projects/cyber-arquitetura-ia-arb/template_adr_stride.md", `# ADR-001 · Arquitetura Segura Multi-AZ & Guardrails de IA (NovaPay Copilot)

## 1. Contexto & Veredito do Comitê ARB
- **Status:** Proposto -> Aprovado com Condições Bloqueantes
- **Objetivo de negócio:** ...

## 2. Matriz de Ameaças (STRIDE + OWASP LLM)
| Categoria | Ameaça Concreta na Proposta Atual | Risco | Controle na Arquitetura Alvo |
| :--- | :--- | :---: | :--- |
| **S**poofing | ... | Crítico | ... |
| **T**ampering | ... | Alto | ... |
| **R**epudiation | ... | Alto | ... |
| **I**nformation Disclosure | ... | Crítico | ... |
| **D**enial of Service / FinOps | ... | Alto | ... |
| **E**levation of Privilege | ... | Crítico | ... |
| **IA / Prompt Injection** | ... | Crítico | ... |

## 3. Opções Avaliadas (Trade-off: Segurança x Custo x Prazo)
- **Opção A (Proposta original):** Rejeitada — risco crítico LGPD e Single-AZ.
- **Opção B (Cluster enterprise ultra-caro):** Rejeitada — estoura orçamento e prazo de 30 dias.
- **Opção C (Recomendada — AWS Well-Architected Multi-AZ + PII Guardrail):** ...

## 4. Condições Bloqueantes antes do Go-Live (Fase 1) vs. Melhorias 30 dias (Fase 2)
1. ...
`);

// ============================================================================
// 5 DESAFIOS PRÁTICOS DE BOOTCAMP (public/evolution/cyber-challenges/...)
// ============================================================================

// BC1: Redes & Linux
writeAsset("evolution/cyber-challenges/bc1-redes-linux/firewall_regras_atuais.txt", `# UFW Status Export — Servidor Clinica Digital (Ficticio)
Status: active
Default: allow (incoming), allow (outgoing)

To                         Action      From
--                         ------      ----
22/tcp                     ALLOW IN    Anywhere (0.0.0.0/0)
23/tcp                     ALLOW IN    Anywhere (0.0.0.0/0)   # Telnet legado
80/tcp                     ALLOW IN    Anywhere (0.0.0.0/0)
443/tcp                    ALLOW IN    Anywhere (0.0.0.0/0)
3306/tcp                   ALLOW IN    Anywhere (0.0.0.0/0)   # MySQL banco de pacientes
8080/tcp                   ALLOW IN    Anywhere (0.0.0.0/0)   # Admin painel teste
`);

writeAsset("evolution/cyber-challenges/bc1-redes-linux/auth_ssh_logs.log", `Jan 10 02:11:04 clinica-srv sshd[4412]: Failed password for root from 203.0.113.45 port 51902 ssh2
Jan 10 02:11:06 clinica-srv sshd[4412]: Failed password for root from 203.0.113.45 port 51902 ssh2
Jan 10 02:11:08 clinica-srv sshd[4412]: Failed password for invalid user admin from 203.0.113.45 port 51910 ssh2
Jan 10 02:11:11 clinica-srv sshd[4419]: Failed password for root from 198.51.100.92 port 48211 ssh2
Jan 10 02:11:13 clinica-srv sshd[4419]: Failed password for root from 198.51.100.92 port 48211 ssh2
Jan 10 02:11:18 clinica-srv sshd[4424]: Accepted password for root from 198.51.100.92 port 48250 ssh2
Jan 10 02:11:21 clinica-srv sshd[4424]: pam_unix(sshd:session): session opened for user root(uid=0)
Jan 10 08:30:12 clinica-srv sshd[5100]: Accepted publickey for carlos-ops from 192.0.2.10 port 54012 ssh2
`);

writeAsset("evolution/cyber-challenges/bc1-redes-linux/sshd_config_inseguro.conf", `# /etc/ssh/sshd_config — Clinica Digital (Ficticio)
Port 22
PermitRootLogin yes
PasswordAuthentication yes
PubkeyAuthentication yes
MaxAuthTries 15
AllowUsers root admin clinica-app carlos-ops
`);

// BC2: AWS Check-up
writeAsset("evolution/cyber-challenges/bc2-aws-checkup/aws_account_snapshot.json", {
  conta: "Fintech PagRapido (Ficticia)",
  regiaoPrincipal: "sa-east-1",
  achados: {
    rootMfaHabilitado: false,
    usuariosIamSemMfa: ["financeiro-joao", "suporte-maria", "dev-lucas"],
    cloudTrailAtivo: false,
    awsBudgetsConfigurado: false,
    s3BucketsPublicos: ["pagrapido-notas-fiscais-2026"],
    volumesEbsSemCriptografia: 6,
    instanciasEc2DesconhecidasEmUsWest2: 4,
  },
});

writeAsset("evolution/cyber-challenges/bc2-aws-checkup/fatura_aws_mensal.csv", [
  "servico,regiao,recurso,custo_usd_mes_anterior,custo_usd_mes_atual,observacao",
  "Amazon EC2,sa-east-1,app-web-prod (t3.medium),38.50,39.10,Servidor legitimo de producao",
  "Amazon EC2,us-west-2,4x g4dn.xlarge sem tag,0.00,1420.00,Instancias GPU suspeitas criadas fora da regiao padrao",
  "Amazon RDS,sa-east-1,db-prod (db.t3.small),42.00,43.00,Banco principal",
  "Amazon EBS,sa-east-1,14 volumes unattached,68.40,68.40,Discos orfaos de servidores ja apagados",
  "Amazon S3,sa-east-1,pagrapido-notas-fiscais-2026,12.00,84.50,Pico anomalo de downloads publicos externos",
].join("\n") + "\n");

// BC3: IaC + DevSecOps
writeAsset("evolution/cyber-challenges/bc3-iac-devsecops/main_inseguro.tf", `# Desafio Bootcamp 3 — Terraform Inseguro (Ficticio)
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
`);

writeAsset("evolution/cyber-challenges/bc3-iac-devsecops/Dockerfile_vulneravel", `FROM python:latest
WORKDIR /srv/app
ENV API_TOKEN="tok_live_ficticio_99887766"
COPY . .
RUN pip install flask requests
USER root
CMD ["python", "server.py"]
`);

writeAsset("evolution/cyber-challenges/bc3-iac-devsecops/workflow_sem_seguranca.yml", `name: Deploy Sexta Feira
on: [push]
jobs:
  ship:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: echo "Publicando sem Checkov, Trivy ou testes!"
`);

// BC4: Python IAM
writeAsset("evolution/cyber-challenges/bc4-python-iam/iam_policies_dump.json", {
  geradoEm: "2027-03-20",
  entidades: [
    { tipo: "user", nome: "root", mfa: false, accessKeyDias: 310, actions: ["*"] },
    { tipo: "user", nome: "ex-dev-rafael", mfa: false, diasInativo: 185, accessKeyDias: 210, actions: ["*"] },
    { tipo: "role", nome: "ci-deploy-role", mfa: false, diasInativo: 0, accessKeyDias: 0, actions: ["iam:PassRole", "ec2:*"] },
    { tipo: "user", nome: "carlos-sec", mfa: true, diasInativo: 0, accessKeyDias: 18, actions: ["iam:Get*", "iam:List*", "s3:GetBucketPolicy"] },
  ],
});

writeAsset("evolution/cyber-challenges/bc4-python-iam/cloudtrail_eventos.json", {
  eventos: [
    { data: "2027-03-19T02:05:00Z", evento: "ConsoleLogin", usuario: "ex-dev-rafael", mfa: false, ip: "203.0.113.88" },
    { data: "2027-03-19T02:07:11Z", evento: "DeleteTrail", usuario: "ex-dev-rafael", mfa: false, ip: "203.0.113.88" },
    { data: "2027-03-19T02:09:44Z", evento: "CreateAccessKey", usuario: "ex-dev-rafael", mfa: false, ip: "203.0.113.88" },
    { data: "2027-03-19T11:30:00Z", evento: "DescribeInstances", usuario: "carlos-sec", mfa: true, ip: "192.0.2.44" },
  ],
});

// BC5: ARB + IA Security
writeAsset("evolution/cyber-challenges/bc5-arb-ia/proposta_arquitetura_dev.md", `# Proposta Técnica Rápida — Assistente de IA no Portal de Clientes (Fictício)

- **Frontend:** Aplicação web chamando diretamente a API da LLM com a chave salva no arquivo \`.env\` público do build.
- **Banco de Dados:** RDS PostgreSQL em subnet pública para facilitar acesso do time de suporte de casa.
- **Integração IA:** A cada pergunta do cliente, o backend consulta o cadastro completo (Nome, CPF, Endereço, Renda e Faturas) e cola tudo no prompt da LLM externa sem mascaramento.
- **Logs:** Todos os prompts e respostas ficam gravados em texto aberto para análise futura.
- **Custo:** Sem limite de requisições por usuário (risco de bot disparar milhares de chamadas).
`);

writeAsset("evolution/cyber-challenges/bc5-arb-ia/matriz_riscos_lgpd.csv", [
  "dado,tipo_lgpd,volume_registros,risco_envio_llm,impacto_financeiro_estimado",
  "CPF e data de nascimento,Pessoal Critico,120000,ALTO (proibido sem mascara),Multa LGPD + processos individuais",
  "Historico financeiro e inadimplencia,Sensivel Financeiro,120000,CRITICO (nao enviar),Perda de parceria bancaria e dano reputacional",
  "Chave de API da LLM no frontend,Segredo Tecnico,1,CRITICO (roubo imediato),Estouro de fatura em milhares de dolares em horas",
  "Politicas de atendimento e FAQ,Publico,350,BAIXO (permitido),Nenhum",
].join("\n") + "\n");

console.log("Arquivos sintéticos dos 4 projetos Cyber e 5 desafios Bootcamp gerados com sucesso em public/evolution/!");
