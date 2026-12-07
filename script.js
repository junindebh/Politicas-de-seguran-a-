/* TechProz Inc. — Política de Segurança da Informação (PSI v2.0) | script.js */
const levelsData = [
    {
        "nivel": "Nível 01",
        "titulo": "Pública",
        "resumo": "Informações aprovadas formalmente para acesso externo sem impacto negativo à TechProz Inc.",
        "exemplos": [
            "Portal institucional da TechProz Inc., comunicados à imprensa e artigos técnicos públicos.",
            "Vagas de emprego abertas e documentação pública de APIs abertas homologadas.",
            "Esta versão pública de conscientização da Política de Segurança da Informação."
        ],
        "criptografia": "HTTPS / TLS 1.3 obrigatório para garantir autenticidade e evitar adulteração em trânsito.",
        "compartilhamento": "Livre divulgação externa após revisão, proibida a exposição de metadados internos."
    },
    {
        "nivel": "Nível 02",
        "titulo": "Interna",
        "resumo": "Dados operacionais destinados exclusivamente aos colaboradores e prestadores autenticados.",
        "exemplos": [
            "Manuais internos de onboarding, organogramas, normativas de RH e atas de reunião.",
            "Cronogramas gerais de sprints e wikis operacionais sem segredos industriais.",
            "Inventário geral de ativos não sensíveis."
        ],
        "criptografia": "TLS 1.3 em trânsito e criptografia padrão em repouso nos repositórios internos.",
        "compartilhamento": "Permitido apenas entre colaboradores via canais corporativos; proibido publicar externamente."
    },
    {
        "nivel": "Nível 03",
        "titulo": "Confidencial",
        "resumo": "Dados sensíveis de clientes e negócios cuja exposição acarreta multas da LGPD e perda contratual.",
        "exemplos": [
            "Bases cadastrais, contratos comerciais, faturamento e dados pessoais de clientes da TechProz.",
            "Documentação arquitetural de sistemas internos e relatórios financeiros.",
            "Relatórios de auditoria, pentests e tickets de vulnerabilidades corrigidas."
        ],
        "criptografia": "AES-256-GCM obrigatório em repouso + TLS 1.3 em trânsito com chaves gerenciadas.",
        "compartilhamento": "Externo apenas sob NDA assinado e portal criptografado com expiração de link."
    },
    {
        "nivel": "Nível 04",
        "titulo": "Restrita",
        "resumo": "Ativos críticos de altíssimo sigilo — alvo direto da tentativa recente de invasão bloqueada.",
        "exemplos": [
            "Código-fonte proprietário, algoritmos exclusivos e projetos estratégicos em P&D.",
            "Bancos de dados de produção de clientes, chaves privadas KMS/HSM e tokens de API.",
            "Credenciais privilegiadas de administração de servidores internos, firewalls e backups."
        ],
        "criptografia": "AES-256-GCM com chaves dedicadas em HSM/KMS rotacionadas a cada 90 dias + mTLS.",
        "compartilhamento": "Estritamente proibido fora do ambiente controlado; acesso somente sob autorização formal do CISO."
    }
];
const modulesData = [
    {
        "codigo": "PSI-01",
        "titulo": "Gestão de Senhas Seguras",
        "categoria": "Identidade",
        "regras": [
            "Comprimento mínimo obrigatório de 14 caracteres complexos ou passphrases de alta entropia.",
            "Uso obrigatório do Cofre de Senhas Corporativo homologado para geração e guarda de credenciais únicas.",
            "Bloqueio automático de credenciais comprometidas via verificação contínua contra bases de vazamentos.",
            "Proibição expressa de reutilização de senhas entre serviços pessoais e sistemas da TechProz Inc."
        ],
        "justificativa": "Na tentativa de invasão recente contra os servidores da TechProz Inc., os atacantes empregaram ataques automatizados de força bruta e Credential Stuffing. Exigir 14+ caracteres únicos e bloquear senhas vazadas inviabiliza a quebra computacional e anula dicionários de hackers."
    },
    {
        "codigo": "PSI-02",
        "titulo": "Autenticação Multifator (MFA)",
        "categoria": "Identidade",
        "regras": [
            "MFA obrigatório em 100% dos acessos: VPN WireGuard, e-mail, repositórios Git, nuvem e servidores SSH.",
            "Adoção obrigatória de tokens resistentes a phishing FIDO2/WebAuthn e aplicativos autenticadores TOTP.",
            "Banimento total do uso de SMS ou chamadas telefônicas como segundo fator de autenticação.",
            "Ativação de correspondência numérica (Number Matching) para impedir fadiga de notificações MFA."
        ],
        "justificativa": "Mesmo se uma senha for capturada por phishing, o MFA FIDO2/TOTP impede o invasor de autenticar nos servidores internos. O banimento de SMS elimina a vulnerabilidade a golpes de SIM Swap (clonagem de chip junto à operadora)."
    },
    {
        "codigo": "PSI-03",
        "titulo": "Criptografia de Ponta a Ponta",
        "categoria": "Infraestrutura",
        "regras": [
            "Criptografia padrão AES-256-GCM em repouso para bancos de clientes, repositórios e discos de servidores.",
            "Criptografia TLS 1.3 obrigatória em trânsito para todas as APIs, aplicações internas e comunicações.",
            "Gestão centralizada, segregada e rotação periódica de chaves criptográficas via KMS/HSM dedicado.",
            "Desativação completa de protocolos obsoletos (HTTP, FTP, Telnet, TLS 1.0 e TLS 1.1)."
        ],
        "justificativa": "Em caso de interceptação de tráfego ou acesso físico indevido a volumes de armazenamento, o padrão AES-256-GCM e o TLS 1.3 garantem que os dados confidenciais dos clientes e projetos permaneçam matematicamente ilegíveis, protegendo a empresa contra vazamentos e multas da LGPD."
    },
    {
        "codigo": "PSI-04",
        "titulo": "Controle de Acesso e Privilégio Mínimo",
        "categoria": "Identidade",
        "regras": [
            "Aplicação rigorosa de RBAC (Controle Baseado em Função) e arquitetura Zero Trust (\"nunca confie, sempre verifique\").",
            "Separação de ambientes: desenvolvedores não possuem acesso direto de escrita nos servidores de produção.",
            "Revisão trimestral obrigatória de privilégios e revogação imediata no desligamento de colaboradores.",
            "Acesso administrativo temporário Just-in-Time (JIT) com gravação e auditoria integral de sessão."
        ],
        "justificativa": "A restrição de privilégios impediu que os atacantes realizassem movimentação lateral durante a tentativa de intrusão recente. Com RBAC, JIT e revisão trimestral, o comprometimento de uma única conta não expõe os bancos de dados centrais."
    },
    {
        "codigo": "PSI-05",
        "titulo": "Backups Regulares e Imutáveis",
        "categoria": "Infraestrutura",
        "regras": [
            "Estratégia 3-2-1-1-0: 3 cópias dos dados, em 2 mídias distintas, 1 offsite, 1 cópia air-gapped/imutável e 0 erros.",
            "Snapshots imutáveis (bloqueio WORM) que impedem exclusão ou alteração mesmo por contas administrativas.",
            "Replicação automática a cada 4 horas dos repositórios de código-fonte e bancos de dados críticos.",
            "Testes mensais obrigatórios e documentados de restauração completa (Disaster Recovery)."
        ],
        "justificativa": "Ataques modernos de ransomware buscam comprometer e apagar os backups antes de criptografar os servidores principais. A cópia air-gapped/imutável e os testes mensais de restore asseguram continuidade operacional total sem pagamento de resgate."
    },
    {
        "codigo": "PSI-06",
        "titulo": "Treinamentos de Conscientização",
        "categoria": "Governança",
        "regras": [
            "Onboarding obrigatório de segurança da informação antes da liberação de qualquer acesso interno.",
            "Simulações mensais de phishing e engenharia social com trilhas educativas imediatas.",
            "Treinamento semestral de codificação segura (OWASP Top 10) para toda a engenharia de software.",
            "Canal de reporte de 1 clique integrado ao e-mail corporativo para denúncia rápida de suspeitas ao SOC."
        ],
        "justificativa": "A engenharia social continua sendo o principal vetor inicial de intrusão contra empresas de tecnologia. Simulações mensais e o botão de reporte de 1 clique transformam os colaboradores na primeira linha ativa de detecção."
    },
    {
        "codigo": "PSI-07",
        "titulo": "Dispositivos Corporativos",
        "categoria": "Dispositivos",
        "regras": [
            "Gerenciamento centralizado via MDM com inventário em tempo real e bloqueio automático de tela em 3 minutos.",
            "Agente EDR (Endpoint Detection and Response) ativo 24/7 com quarentena automática de ameaças.",
            "Criptografia total de disco obrigatória (BitLocker no Windows, FileVault no macOS, LUKS no Linux).",
            "Bloqueio físico e lógico de portas USB para mídias de armazenamento não autorizadas pela TI."
        ],
        "justificativa": "As estações corporativas acessam diretamente os servidores e códigos da TechProz Inc. Com BitLocker/FileVault, EDR ativo e bloqueio de portas USB, neutralizamos infecções por pendrives maliciosos (BadUSB) e protegemos dados em caso de perda ou furto do notebook."
    },
    {
        "codigo": "PSI-08",
        "titulo": "Dispositivos Pessoais / BYOD",
        "categoria": "Dispositivos",
        "regras": [
            "Containerização obrigatória via MAM (Mobile Application Management) isolando aplicativos corporativos dos pessoais.",
            "Proibição expressa de armazenamento local de código-fonte, documentos restritos ou bases de clientes em aparelhos pessoais.",
            "Exigência de biometria, sistema operacional atualizado e bloqueio de dispositivos com root/jailbreak.",
            "Autorização para Wipe Remoto Seletivo (apagando apenas o container corporativo em caso de perda ou desligamento)."
        ],
        "justificativa": "Aparelhos pessoais não possuem o mesmo endurecimento (hardening) da rede interna. A containerização MAM com wipe remoto seletivo e o bloqueio de armazenamento local de código-fonte permitem mobilidade segura sem expor a propriedade intelectual da TechProz."
    },
    {
        "codigo": "PSI-09",
        "titulo": "Monitoramento Contínuo, Rede & Resposta a Incidentes",
        "categoria": "Infraestrutura",
        "regras": [
            "Segmentação de rede por VLANs isoladas e acesso remoto exclusivo via VPN WireGuard autenticada com MFA.",
            "Monitoramento contínuo 24/7 via SIEM com correlação automatizada de logs de servidores, firewall e endpoints.",
            "Aplicação de patches críticos de segurança em até 48 horas após a divulgação de vulnerabilidades.",
            "Plano formal de Resposta a Incidentes (CSIRT) alinhado à ISO/IEC 27001 e prazos de notificação da LGPD."
        ],
        "justificativa": "Foi a telemetria de rede que permitiu conter o ataque recente antes do roubo de dados. A segmentação VLAN, VPN WireGuard, SIEM 24/7 e o plano formal de resposta conforme ISO 27001 e LGPD garantem detecção em minutos e conformidade legal."
    }
];
const quizData = [
    {
        "titulo": "Cenário 01: E-mail de Phishing Urgente Pós-Ataque",
        "contexto": "Você recebe um e-mail urgente de \"Suporte TI TechProz <alerta@techpr0z-seguranca.com>\" informando que, devido à recente tentativa de invasão, sua conta será bloqueada em 15 minutos se você não validar sua senha e token no link fornecido.",
        "opcoes": [
            {
                "texto": "Clicar rapidamente no link e digitar sua senha corporativa para evitar o bloqueio da conta.",
                "correta": false
            },
            {
                "texto": "Notar o domínio falso (\"techpr0z\" com zero), NÃO clicar no link e acionar o botão de reporte de 1 clique ao SOC.",
                "correta": true
            },
            {
                "texto": "Encaminhar o e-mail para todos os colegas do setor perguntando se alguém já clicou.",
                "correta": false
            }
        ],
        "explicacao": "Correto! Golpes de Spear-Phishing exploram o senso de urgência após incidentes reais usando domínios falsos (Typosquatting). Reportar ao SOC permite bloquear a campanha para toda a TechProz Inc."
    },
    {
        "titulo": "Cenário 02: Pendrive Encontrado no Estacionamento",
        "contexto": "Ao chegar à sede da TechProz Inc., você encontra um pendrive próximo à portaria com a etiqueta: \"TechProz — Folha Salarial & Projetos 2026\".",
        "opcoes": [
            {
                "texto": "Conectar o pendrive no seu notebook corporativo para descobrir quem é o proprietário.",
                "correta": false
            },
            {
                "texto": "Plugar o pendrive em um computador secundário da recepção para abrir os arquivos.",
                "correta": false
            },
            {
                "texto": "Nunca conectar em nenhum equipamento; entregar imediatamente à equipe de Segurança da Informação para perícia.",
                "correta": true
            }
        ],
        "explicacao": "Perfeito! Pela diretriz PSI-07, portas USB de armazenamento são bloqueadas justamente contra ataques \"USB Drop / BadUSB\", nos quais pendrives executam payloads maliciosos assim que conectados."
    },
    {
        "titulo": "Cenário 03: Pedido de Acesso Privilegiado via Chat",
        "contexto": "Um suposto prestador externo envia mensagem direta no chat corporativo dizendo que está em call com um cliente e precisa urgentemente que você envie sua chave de API ou credencial de administrador do servidor.",
        "opcoes": [
            {
                "texto": "Enviar a chave de API por mensagem privada pedindo para ele apagar o histórico em seguida.",
                "correta": false
            },
            {
                "texto": "Recusar o envio de credenciais (proibido pela PSI-04) e exigir solicitação formal via fluxo RBAC/JIT aprovado pelo gestor.",
                "correta": true
            },
            {
                "texto": "Compartilhar a tela e digitar sua senha de administrador remotamente para ele executar o comando.",
                "correta": false
            }
        ],
        "explicacao": "Excelente! Credenciais e chaves KMS/API são pessoais e intransferíveis. Todo acesso privilegiado exige aprovação formal e rastreabilidade via RBAC e Just-in-Time (PSI-04)."
    },
    {
        "titulo": "Cenário 04: Tentativa de Login Suspeita no MFA",
        "contexto": "Às 02h40 da madrugada, seu aplicativo autenticador MFA dispara uma solicitação de aprovação de login na sua conta corporativa da TechProz Inc. originada de outro país.",
        "opcoes": [
            {
                "texto": "Tocar em \"Aprovar\" para parar o alerta sonoro no celular.",
                "correta": false
            },
            {
                "texto": "Ignorar a notificação e voltar a dormir sem tomar nenhuma providência.",
                "correta": false
            },
            {
                "texto": "Rejeitar imediatamente a solicitação, alterar sua senha no cofre corporativo (PSI-01) e acionar o SOC.",
                "correta": true
            }
        ],
        "explicacao": "Decisão exemplar! O disparo inesperado do MFA indica que um atacante já possui sua senha e está tentando ultrapassar a segunda camada. Rejeitar e trocar a senha imediatamente neutraliza a invasão."
    }
];

document.getElementById('theme-btn').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

document.getElementById('class-grid').innerHTML = levelsData.map(l => `
    <article class="card">
        <span class="tag">${l.nivel}</span>
        <h3>Informação ${l.titulo}</h3>
        <p style="font-size:0.86rem;color:var(--muted);margin-bottom:0.75rem;">${l.resumo}</p>
        <ul>${l.exemplos.map(e => `<li>${e}</li>`).join('')}</ul>
        <p style="font-size:0.82rem;margin-top:0.5rem;"><strong>Criptografia:</strong> ${l.criptografia}</p>
        <p style="font-size:0.82rem;margin-top:0.35rem;"><strong>Compartilhamento:</strong> ${l.compartilhamento}</p>
    </article>
`).join('');

let activeCat = 'Todos';
const cats = ['Todos', 'Identidade', 'Infraestrutura', 'Dispositivos', 'Governança'];
const catWrap = document.getElementById('cat-filters');
const psiGrid = document.getElementById('psi-grid');
const searchInput = document.getElementById('search-input');

function renderModules() {
    const q = searchInput.value.toLowerCase();
    const list = modulesData.filter(m => {
        const okCat = activeCat === 'Todos' || m.categoria === activeCat;
        const okQ = !q || (m.titulo + ' ' + m.regras.join(' ') + ' ' + m.justificativa).toLowerCase().includes(q);
        return okCat && okQ;
    });

    psiGrid.innerHTML = list.map((m, i) => `
        <article class="card">
            <span class="tag">${m.codigo} • ${m.categoria}</span>
            <h3>${m.titulo}</h3>
            <ul>${m.regras.map(r => `<li>${r}</li>`).join('')}</ul>
            <button class="btn" style="width:100%;" onclick="document.getElementById('j-${i}').classList.toggle('open')">Justificativa Técnica</button>
            <div id="j-${i}" class="just-box"><strong>Justificativa:</strong> ${m.justificativa}</div>
        </article>
    `).join('');
}

catWrap.innerHTML = cats.map(c => `<button class="btn" data-c="${c}">${c}</button>`).join('');
catWrap.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    activeCat = b.getAttribute('data-c');
    renderModules();
}));
searchInput.addEventListener('input', renderModules);
renderModules();

const pwdField = document.getElementById('pwd-field');
const pwdFill = document.getElementById('pwd-fill');
const pwdStatus = document.getElementById('pwd-status');

function updatePwd() {
    const v = pwdField.value;
    let pool = 0;
    if (/[a-z]/.test(v)) pool += 26;
    if (/[A-Z]/.test(v)) pool += 26;
    if (/[0-9]/.test(v)) pool += 10;
    if (/[^A-Za-z0-9]/.test(v)) pool += 32;
    const bits = Math.round(v.length * Math.log2(pool || 1));
    const score = [v.length >= 14, /[A-Z]/.test(v), /[a-z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
    pwdFill.style.width = (score * 20) + '%';
    pwdFill.style.background = score === 5 ? '#10b981' : (score >= 3 ? '#f59e0b' : '#f43f5e');
    pwdStatus.textContent = v ? `Entropia: ${bits} bits | Critérios: ${score}/5` : 'Aguardando entrada...';
}
pwdField.addEventListener('input', updatePwd);
document.getElementById('gen-pass').addEventListener('click', () => {
    pwdField.type = 'text';
    pwdField.value = 'Escudo-Quantum-' + Math.floor(100 + Math.random() * 899) + '#ZeroTrust';
    updatePwd();
});

let qIdx = 0, qScore = 0;
const quizArea = document.getElementById('quiz-area');
function renderQuiz() {
    if (qIdx >= quizData.length) {
        quizArea.innerHTML = `<span class="tag">Resultado</span><h3>Acertos: ${qScore}/${quizData.length}</h3><button class="btn btn-primary" onclick="qIdx=0;qScore=0;renderQuiz()">Refazer</button>`;
        return;
    }
    const q = quizData[qIdx];
    quizArea.innerHTML = `
        <span class="tag">Simulador • ${qIdx + 1}/${quizData.length}</span>
        <h3>${q.titulo}</h3>
        <p style="font-size:0.86rem;color:var(--muted);margin-bottom:0.8rem;">${q.contexto}</p>
        <div style="display:flex;flex-direction:column;gap:0.45rem;">
            ${q.opcoes.map((o, i) => `<button class="btn" style="text-align:left;" onclick="pickOpt(${i})">${o.texto}</button>`).join('')}
        </div>
        <div id="q-fb" class="just-box"></div>
    `;
}
window.pickOpt = function(i) {
    const q = quizData[qIdx];
    if (q.opcoes[i].correta) qScore++;
    const fb = document.getElementById('q-fb');
    fb.classList.add('open');
    fb.innerHTML = `<strong>${q.opcoes[i].correta ? 'Correto!' : 'Atenção:'}</strong> ${q.explicacao}<br><button class="btn btn-primary" style="margin-top:0.6rem;" onclick="qIdx++;renderQuiz()">Próximo →</button>`;
};
renderQuiz();
