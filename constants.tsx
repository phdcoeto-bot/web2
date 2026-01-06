import { Language, Content } from './types';

export const CONTENT: Record<Language, Content> = {
  [Language.ES]: {
    hero: {
      title: "Tu Solución de Viaje Sin Estrés para el Mundial",
      subtitle: "Soporte 24/7 en Japonés/Coreano y Pagos Seguros Impulsados por Wallester. Obtén tu Tarjeta de Viaje Prepago con beneficios exclusivos.",
      cta: "Regístrate y Obtén tu Tarjeta",
      trust: "Emisión y Cumplimiento Normativo por Wallester"
    },
    features: {
      title: "Por qué elegirnos",
      items: [
        {
          icon: 'support',
          title: "Soporte Nativo 24/7",
          description: "Asistencia inmediata en Japonés o Coreano. ¡Viaja con total tranquilidad!"
        },
        {
          icon: 'security',
          title: "Seguridad Reforzada",
          description: "Mueve dinero a tu tarjeta solo cuando lo necesites con nuestra 'Bóveda de Seguridad'."
        },
        {
          icon: 'esim',
          title: "eSIM Gratis para el Mundial",
          description: "Mantente conectado. Incluimos datos móviles para que no pierdas ni un minuto de la acción."
        }
      ]
    },
    howItWorks: {
      title: "Cómo Funciona",
      steps: [
        { title: "Regístrate", description: "Elige tu plan y completa el registro rápido (KYC por Wallester)." },
        { title: "Activa", description: "Recibe tu tarjeta virtual al instante o solicita la física." },
        { title: "Disfruta", description: "Recarga saldo y usa tu eSIM y beneficios exclusivos." }
      ]
    },
    pricing: {
      title: "Elige tu Plan",
      plans: [
        {
          id: 'basic',
          name: 'Básico',
          price: '$0',
          description: 'Para viajeros ligeros',
          buttonText: 'Elegir Básico',
          features: [
            { text: 'Tarjeta Virtual', included: true },
            { text: 'Soporte por Email', included: true },
            { text: 'eSIM / Datos', included: false },
            { text: 'Tasas Preferenciales', included: false },
          ]
        },
        {
          id: 'premium',
          name: 'Premium',
          price: '$9.99',
          description: 'La opción más popular',
          isRecommended: true,
          buttonText: 'Elegir Premium',
          features: [
            { text: 'Tarjeta Física + Virtual', included: true },
            { text: 'Chat 24/7 Nativo', included: true },
            { text: '1 GB eSIM Gratis', included: true },
            { text: 'Tasas Preferenciales', included: true },
          ]
        },
        {
          id: 'vip',
          name: 'VIP',
          price: '$24.99',
          description: 'Máximo confort y seguridad',
          buttonText: 'Elegir VIP',
          features: [
            { text: 'Tarjeta Metal + Virtual', included: true },
            { text: 'Soporte Teléfono 24/7', included: true },
            { text: '3 GB eSIM + Descuentos', included: true },
            { text: 'Mejor Tasa de Cambio', included: true },
            { text: 'Seguro de Viaje', included: true },
          ]
        }
      ]
    },
    faq: {
      title: "Preguntas Frecuentes",
      items: [
        { question: "¿Es seguro mi dinero?", answer: "Sí, utilizamos tecnología de Wallester y tu dinero se mantiene en cuentas segregadas." },
        { question: "¿Cómo recargo la tarjeta?", answer: "Puedes recargar mediante transferencia bancaria o tarjeta de débito desde la App." },
        { question: "¿En qué idiomas es el soporte?", answer: "Ofrecemos soporte nativo en Japonés, Coreano, Inglés y Español." }
      ]
    },
    footer: {
      copyright: "© 2024 TravelCard World Cup. Todos los derechos reservados.",
      disclaimer: "La tarjeta es emitida por Wallester AS bajo licencia de Visa."
    }
  },
  [Language.JP]: {
    hero: {
      title: "ワールドカップのためのストレスフリーな旅行ソリューション",
      subtitle: "日本語/韓国語での24時間365日サポートとWallesterによる安全な決済。限定特典付きプリペイドトラベルカードを手に入れよう。",
      cta: "今すぐカードを申し込む",
      trust: "発行およびコンプライアンスはWallesterが担当"
    },
    features: {
      title: "選ばれる理由",
      items: [
        {
          icon: 'support',
          title: "24時間365日ネイティブサポート",
          description: "日本語ですぐに対応します。安心して旅行をお楽しみください！"
        },
        {
          icon: 'security',
          title: "強化されたセキュリティ",
          description: "「セキュリティ保管庫」機能を使い、必要な時だけカードに資金を移動できます。"
        },
        {
          icon: 'esim',
          title: "ワールドカップ無料eSIM",
          description: "常に接続を維持。モバイルデータが含まれているので、試合の瞬間を見逃しません。"
        }
      ]
    },
    howItWorks: {
      title: "ご利用の流れ",
      steps: [
        { title: "登録", description: "プランを選び、簡単な登録を完了します（KYCはWallesterが管理）。" },
        { title: "有効化", description: "バーチャルカードを即座に受け取るか、物理カードを注文します。" },
        { title: "楽しむ", description: "残高をチャージして、eSIMと限定特典を利用しましょう。" }
      ]
    },
    pricing: {
      title: "プランの選択",
      plans: [
        {
          id: 'basic',
          name: 'ベーシック',
          price: '¥0',
          description: '身軽な旅行者向け',
          buttonText: 'ベーシックを選択',
          features: [
            { text: 'バーチャルカード', included: true },
            { text: 'メールサポート', included: true },
            { text: 'eSIM / データ', included: false },
            { text: '優遇レート', included: false },
          ]
        },
        {
          id: 'premium',
          name: 'プレミアム',
          price: '¥1,500',
          description: '最も人気のあるオプション',
          isRecommended: true,
          buttonText: 'プレミアムを選択',
          features: [
            { text: '物理 + バーチャルカード', included: true },
            { text: '24時間チャットサポート', included: true },
            { text: '1 GB eSIM 無料', included: true },
            { text: '優遇レート', included: true },
          ]
        },
        {
          id: 'vip',
          name: 'VIP',
          price: '¥3,800',
          description: '最高の快適さと安全性',
          buttonText: 'VIPを選択',
          features: [
            { text: 'メタル + バーチャルカード', included: true },
            { text: '24時間電話サポート', included: true },
            { text: '3 GB eSIM + 割引', included: true },
            { text: '最高の為替レート', included: true },
            { text: '旅行保険', included: true },
          ]
        }
      ]
    },
    faq: {
      title: "よくある質問",
      items: [
        { question: "お金は安全ですか？", answer: "はい、Wallesterの技術を使用しており、資金は分別管理されています。" },
        { question: "カードへのチャージ方法は？", answer: "アプリから銀行振込またはデビットカードでチャージできます。" },
        { question: "サポートの言語は？", answer: "日本語、韓国語、英語、スペイン語でのネイティブサポートを提供しています。" }
      ]
    },
    footer: {
      copyright: "© 2024 TravelCard World Cup. All rights reserved.",
      disclaimer: "カードはVisaのライセンスに基づきWallester ASによって発行されます。"
    }
  },
  [Language.KR]: {
    hero: {
      title: "월드컵을 위한 스트레스 없는 여행 솔루션",
      subtitle: "일본어/한국어 24/7 지원 및 Wallester 기반의 안전한 결제. 독점 혜택이 포함된 선불 여행 카드를 받으세요.",
      cta: "지금 카드 신청하기",
      trust: "발급 및 규정 준수는 Wallester가 담당"
    },
    features: {
      title: "우리를 선택해야 하는 이유",
      items: [
        {
          icon: 'support',
          title: "24/7 원어민 지원",
          description: "한국어로 즉시 지원합니다. 안심하고 여행하세요!"
        },
        {
          icon: 'security',
          title: "강화된 보안",
          description: "'보안 금고'를 사용하여 필요할 때만 카드에 자금을 이체하세요."
        },
        {
          icon: 'esim',
          title: "월드컵 무료 eSIM",
          description: "항상 연결 상태를 유지하세요. 모바일 데이터가 포함되어 있어 경기를 놓치지 않습니다."
        }
      ]
    },
    howItWorks: {
      title: "이용 방법",
      steps: [
        { title: "등록", description: "요금제를 선택하고 빠른 등록을 완료하세요 (KYC는 Wallester 관리)." },
        { title: "활성화", description: "가상 카드를 즉시 받거나 실물 카드를 주문하세요." },
        { title: "즐기기", description: "잔액을 충전하고 eSIM 및 독점 혜택을 이용하세요." }
      ]
    },
    pricing: {
      title: "요금제 선택",
      plans: [
        {
          id: 'basic',
          name: '기본',
          price: '₩0',
          description: '가벼운 여행자를 위해',
          buttonText: '기본 선택',
          features: [
            { text: '가상 카드', included: true },
            { text: '이메일 지원', included: true },
            { text: 'eSIM / 데이터', included: false },
            { text: '우대 환율', included: false },
          ]
        },
        {
          id: 'premium',
          name: '프리미엄',
          price: '₩13,500',
          description: '가장 인기 있는 옵션',
          isRecommended: true,
          buttonText: '프리미엄 선택',
          features: [
            { text: '실물 + 가상 카드', included: true },
            { text: '24/7 채팅 지원', included: true },
            { text: '1 GB eSIM 무료', included: true },
            { text: '우대 환율', included: true },
          ]
        },
        {
          id: 'vip',
          name: 'VIP',
          price: '₩34,000',
          description: '최고의 편안함과 안전',
          buttonText: 'VIP 선택',
          features: [
            { text: '메탈 + 가상 카드', included: true },
            { text: '24/7 전화 지원', included: true },
            { text: '3 GB eSIM + 할인', included: true },
            { text: '최고 환율', included: true },
            { text: '여행 보험', included: true },
          ]
        }
      ]
    },
    faq: {
      title: "자주 묻는 질문",
      items: [
        { question: "내 돈은 안전한가요?", answer: "네, Wallester 기술을 사용하며 자금은 분리된 계좌에 보관됩니다." },
        { question: "카드 충전은 어떻게 하나요?", answer: "앱에서 은행 송금 또는 직불 카드를 통해 충전할 수 있습니다." },
        { question: "지원 언어는 무엇인가요?", answer: "한국어, 일본어, 영어, 스페인어 원어민 지원을 제공합니다." }
      ]
    },
    footer: {
      copyright: "© 2024 TravelCard World Cup. All rights reserved.",
      disclaimer: "카드는 Visa 라이선스 하에 Wallester AS에서 발급합니다."
    }
  }
};