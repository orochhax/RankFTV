"""
API sintética PROPOSITALMENTE VULNERÁVEL da NovaPay (apenas para treino de SAST/OWASP Top 10 e Gitleaks).
Missão no Projeto 2 (C2): deixar a esteira (Bandit + Gitleaks) detectar estas falhas,
barrar o PR automaticamente e depois corrigir cada vulnerabilidade!
"""
import hashlib
import sqlite3
import subprocess
import urllib.request

# FALHA 1 (Secret Scanning / Gitleaks + OWASP A02): credencial hardcoded no código
AWS_ACCESS_KEY_ID = "AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
DB_PASSWORD = "NovaPayProdPassword2026!"


def hash_senha_inseguro(senha: str) -> str:
    # FALHA 2 (OWASP A02 - Cryptographic Failures): SHA-256 rápido sem salt (usar Argon2id/bcrypt)
    return hashlib.sha256(senha.encode()).hexdigest()


def buscar_cliente_por_cpf(conn: sqlite3.Connection, cpf: str):
    # FALHA 3 (OWASP A03 - SQL Injection): concatenação direta de entrada do usuário na query
    query = f"SELECT id, nome, saldo FROM clientes WHERE cpf = '{cpf}'"
    return conn.execute(query).fetchall()


def baixar_comprovante_url(url_fornecida_usuario: str) -> bytes:
    # FALHA 4 (OWASP A10 - SSRF): permite acessar http://169.254.169.254/latest/meta-data/
    with urllib.request.urlopen(url_fornecida_usuario, timeout=5) as resp:
        return resp.read()


def diagnosticar_host(host: str) -> str:
    # FALHA 5 (OWASP A03 - OS Command Injection / Bandit B602): shell=True com input não validado
    return subprocess.check_output(f"ping -c 1 {host}", shell=True, text=True)


def obter_extrato_pedido(pedido_id: int, usuario_logado_id: int, db: dict):
    # FALHA 6 (OWASP A01 - Broken Access Control / IDOR): ignora se o pedido pertence ao usuario_logado_id!
    return db.get(pedido_id)
