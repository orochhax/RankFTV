-- Base sintética para o Desafio 6/8 (Agente NL2SQL Read-Only + Auditoria Financeira)
CREATE TABLE IF NOT EXISTS clientes (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL,
  plano TEXT NOT NULL,
  valor_contratado NUMERIC(10, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS faturas (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  competencia TEXT NOT NULL,
  valor_cobrado NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL,
  vencimento DATE NOT NULL
);

INSERT INTO clientes (id, nome, plano, valor_contratado) VALUES
  (1, 'Alfa Logística Ltda', 'Enterprise', 8500.00),
  (2, 'Beta Comércio S/A', 'Pro', 4200.00),
  (3, 'Gama Telecom', 'Enterprise', 11000.00),
  (4, 'Delta Distribuidora', 'Starter', 1900.00),
  (5, 'Épsilon Saúde', 'Pro', 5600.00);

INSERT INTO faturas (id, cliente_id, competencia, valor_cobrado, status, vencimento) VALUES
  (101, 1, '2026-10', 8500.00, 'pago', '2026-10-10'),
  (102, 1, '2026-11', 9350.00, 'em_aberto', '2026-11-10'), -- divergência +850.00
  (103, 2, '2026-10', 4200.00, 'pago', '2026-10-10'),
  (104, 2, '2026-11', 4200.00, 'pago', '2026-11-10'),
  (105, 3, '2026-10', 11000.00, 'pago', '2026-10-15'),
  (106, 3, '2026-11', 12650.00, 'atrasado', '2026-11-15'), -- divergência +1650.00
  (107, 4, '2026-10', 1900.00, 'pago', '2026-10-05'),
  (108, 4, '2026-11', 1900.00, 'em_aberto', '2026-11-05'),
  (109, 5, '2026-10', 5600.00, 'pago', '2026-10-20'),
  (110, 5, '2026-11', 6100.00, 'em_aberto', '2026-11-20'); -- divergência +500.00
