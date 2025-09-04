// ========================================
// Configurações Centralizadas do Site
// ========================================
// Este arquivo facilita a manutenção do site
// Todas as informações importantes estão aqui

const siteConfig = {
    // ========================================
    // Informações da Doutora
    // ========================================
    doctor: {
        name: "Dra. Ivanise Cardoso",
        cro: "CRO-RJ: 39.553",
        specialty: "Ortodontia",
        experience: "8 anos de experiência",
        tagline: "Transformando sorrisos com excelência e carinho"
    },

    // ========================================
    // Informações de Contato
    // ========================================
    contact: {
        whatsapp: {
            number: "5521999688802",
            displayNumber: "(21) 99968-8802",
            message: "Olá, gostaria de mais informações.",
            messageSchedule: "Olá, gostaria de agendar uma consulta."
        },
        email: "ivanisecardosoics@gmail.com",
        instagram: "@dra.ivanise.cardoso",
        instagramUrl: "https://www.instagram.com/dra.ivanise.cardoso/"
    },

    // ========================================
    // Endereço do Consultório
    // ========================================
    address: {
        street: "Rua Farme de Amoedo, 75",
        complement: "Sala 702",
        neighborhood: "Ipanema",
        city: "Rio de Janeiro",
        state: "RJ",
        country: "Brasil",
        // Coordenadas para o Google Maps
        coordinates: {
            lat: -22.9838,
            lng: -43.2096
        }
    },

    // ========================================
    // Horário de Funcionamento
    // ========================================
    businessHours: {
        weekdays: "Segunda a Sexta: 9h às 18h",
        saturday: "Sábado: 9h às 13h",
        sunday: "Fechado"
    },

    // ========================================
    // Google Maps (Integração Simplificada)
    // ========================================
    googleMaps: {
        // Usando iframe embed - NÃO PRECISA de API key!
        embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.879874628!2d-43.20314008508566!3d-22.984095984973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bd51084952b37%3A0x72621187079c79e3!2sEd.%20S%C3%A3o%20Paulo!5e0!3m2!1spt-BR!2sbr",
        directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Ed.+São+Paulo,+Rua+Farme+de+Amoedo,+75+-+Ipanema,+Rio+de+Janeiro+-+RJ"
    },

    // ========================================
    // Redes Sociais (adicionar conforme necessário)
    // ========================================
    socialMedia: {
        instagram: {
            url: "https://www.instagram.com/dra.ivanise.cardoso/",
            icon: "fab fa-instagram"
        },
        whatsapp: {
            url: "https://wa.me/5521999688802",
            icon: "fab fa-whatsapp"
        }
        // Adicione outras redes sociais aqui se necessário
        // facebook: { url: "", icon: "fab fa-facebook" }
    },

    // ========================================
    // Tratamentos Oferecidos
    // ========================================
    treatments: {
        orthodontics: {
            title: "Aparelho Ortodôntico Fixo",
            description: "Correção precisa e eficaz com tecnologia atualizada",
            benefits: [
                "Resultado garantido",
                "Várias opções estéticas",
                "Acompanhamento mensal"
            ]
        },
        invisalign: {
            title: "Invisalign",
            description: "Alinhadores transparentes e removíveis",
            benefits: [
                "Totalmente invisível",
                "Removível para comer",
                "Mais confortável"
            ],
            featured: true
        },
        pediatric: {
            title: "Ortodontia Infantil",
            description: "Prevenção e correção precoce",
            benefits: [
                "Tratamento preventivo",
                "Ambiente acolhedor",
                "Técnicas lúdicas"
            ]
        }
    },

    // ========================================
    // Formação Acadêmica
    // ========================================
    education: [
        "Graduação em Odontologia - UERJ (2009)",
        "Especialização em Dentística Restauradora - UERJ",
        "Especialização em Ortodontia - HCA",
        "Credenciamento Invisalign",
        "Mestrado em Ortodontia - UERJ"
    ],

    // ========================================
    // Cursos e Certificações
    // ========================================
    continuingEducation: [
        "Master em Mecânica Ortodôntica",
        "Ortopedia Facial e Ortodontia Interceptativa",
        "Ortodontia Pediátrica",
        "Imersão Business and Clinical - Invisalign",
        "Atualização em Disfunção Temporomandibular"
    ],

    // ========================================
    // Estatísticas (para a seção Sobre)
    // ========================================
    stats: {
        patients: "+500",
        rating: "5.0",
        ages: "Todas",
        technology: "3D"
    },

    // ========================================
    // Depoimentos de Pacientes
    // ========================================
    testimonials: [
        {
            name: "Simone Macedo",
            role: "Mãe do Téo",
            text: "Já são mais de dois anos que meu filho Téo, de 8 anos, está sob os cuidados da Dra. Ivanise, e a experiência tem sido excepcional. Sua abordagem é atenciosa e profissional, o que tornou o tratamento dentário uma jornada tranquila e segura.",
            rating: 5
        },
        {
            name: "Cecília Turque",
            role: "Paciente Invisalign",
            text: "Sua dedicação e precisão no trabalho transmitem confiança desde o primeiro atendimento. Conhecimento técnico e atenção aos detalhes para garantir o melhor resultado. Excelente profissional. Amei! 🥰",
            rating: 5
        },
        {
            name: "Michelle Alves",
            role: "Paciente há 3 anos",
            text: "Ivanise é muito atenciosa e competente! Atenta aos detalhes, sempre busca a melhor forma de atender às queixas e resolver nossos desconfortos. Além de tudo, o consultório é muito agradável! Recomendo a todos!",
            rating: 5
        }
    ],

    // ========================================
    // Meta Tags para SEO
    // ========================================
    seo: {
        title: "Dra. Ivanise Cardoso - Ortodontia Especializada | Ipanema - RJ",
        description: "Ortodontia especializada para adultos e crianças em Ipanema, Rio de Janeiro. Invisalign, aparelho ortodôntico e tratamento personalizado.",
        keywords: "ortodontia, dentista, invisalign, aparelho, ipanema, rio de janeiro, ortodontista",
        author: "Dra. Ivanise Cardoso",
        ogImage: "/assets/images/og-image.jpg" // Imagem para compartilhamento
    },

    // ========================================
    // Cores do Site (em HEX)
    // ========================================
    colors: {
        primary: "#cb8c7c",       // Rosa suave
        primaryDark: "#b67766",    // Rosa escuro
        primaryLight: "#e0a696",   // Rosa claro
        secondary: "#59493b",      // Marrom
        text: "#333333",          // Texto principal
        textLight: "#666666",     // Texto secundário
        background: "#ffffff",     // Fundo branco
        backgroundAlt: "#f8f6f4"   // Fundo alternativo
    },

    // ========================================
    // Configurações de Animação
    // ========================================
    animations: {
        duration: "0.3s",
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        scrollRevealOffset: 150
    },

    // ========================================
    // URLs Externas
    // ========================================
    externalLinks: {
        invisalign: "https://www.invisalign.com.br/",
        cro: "http://www.cro-rj.org.br/"
    },

    // ========================================
    // Imagens do Site (escolhidas pela Dra. Ivanise)
    // ========================================
    images: {
        hero: "assets/images/dra-ivanise-sentada-em-seu-escritório.png",
        gallery: [
            {
                src: "assets/images/dra-ivanise-com-vestido-preto-sentada-no-sofa.png",
                alt: "Dra. Ivanise Cardoso",
                title: "Dra. Ivanise Cardoso",
                subtitle: "Especialista em Ortodontia"
            },
            {
                src: "assets/images/dra-ivanise-com-estojos-invisalign-em-suas-maos.png",
                alt: "Dra. Ivanise com alinhadores Invisalign",
                title: "Invisalign",
                subtitle: "Alinhadores transparentes"
            },
            {
                src: "assets/images/dra-ivanise-cardoso-entregando-kit-invisalign.png",
                alt: "Dra. Ivanise entregando kit Invisalign",
                title: "Atendimento Personalizado",
                subtitle: "Cuidado em cada detalhe"
            }
        ],
        favicon: "assets/icons/logo-dra-ivanise-cardoso.ico"
    }
};

// ========================================
// Função para obter URL do WhatsApp
// ========================================
function getWhatsAppUrl(message = null) {
    const number = siteConfig.contact.whatsapp.number;
    const defaultMessage = message || siteConfig.contact.whatsapp.message;
    return `https://wa.me/${number}?text=${encodeURIComponent(defaultMessage)}`;
}

// ========================================
// Função para obter endereço completo
// ========================================
function getFullAddress() {
    const addr = siteConfig.address;
    return `${addr.street} - ${addr.complement}, ${addr.neighborhood}, ${addr.city} - ${addr.state}`;
}

// ========================================
// Função para obter URL do Google Maps
// ========================================
function getGoogleMapsUrl() {
    const coords = siteConfig.address.coordinates;
    return `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`;
}

// ========================================
// Exportar configurações
// ========================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = siteConfig;
}
