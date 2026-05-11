import { Linking, Share } from 'react-native';

/**
 * Utility to share data and images through different apps
 * (Email, WhatsApp, Facebook, etc.)
 */

interface ShareData {
  subject?: string;
  body: string;
  imageUrl?: string;
}

/**
 * Send via Email using mailto: intent
 */
export function shareViaEmail(data: ShareData) {
  const subject = encodeURIComponent(data.subject || '');
  const body = encodeURIComponent(data.body);
  const emailUrl = `mailto:?subject=${subject}&body=${body}`;

  Linking.openURL(emailUrl).catch(() => {
    // Fallback to system share
    Share.share({
      message: data.body,
      title: data.subject,
    });
  });
}

/**
 * Share via WhatsApp
 */
export function shareViaWhatsApp(data: ShareData) {
  const text = encodeURIComponent(`${data.subject ? data.subject + '\n\n' : ''}${data.body}`);
  
  // Try WhatsApp URL schemes
  const whatsappUrls = [
    `whatsapp://send?text=${text}`,
    `https://wa.me/?text=${text}`,
  ];

  let attempted = false;
  const tryNext = (index: number) => {
    if (index >= whatsappUrls.length) {
      // Fallback to system share
      if (!attempted) {
        attempted = true;
        Share.share({
          message: data.body,
          title: data.subject,
        });
      }
      return;
    }
    Linking.openURL(whatsappUrls[index]).catch(() => tryNext(index + 1));
  };
  tryNext(0);
}

/**
 * Share via Facebook
 */
export function shareViaFacebook(data: ShareData) {
  const text = encodeURIComponent(`${data.subject ? data.subject + '\n\n' : ''}${data.body}`);
  
  const facebookUrls = [
    `fb://share/?text=${text}`,
    `https://www.facebook.com/sharer/sharer.php?quote=${text}`,
  ];

  let attempted = false;
  const tryNext = (index: number) => {
    if (index >= facebookUrls.length) {
      if (!attempted) {
        attempted = true;
        Share.share({
          message: data.body,
          title: data.subject,
        });
      }
      return;
    }
    Linking.openURL(facebookUrls[index]).catch(() => tryNext(index + 1));
  };
  tryNext(0);
}

/**
 * Share via Messenger
 */
export function shareViaMessenger(data: ShareData) {
  const text = encodeURIComponent(`${data.subject ? data.subject + '\n\n' : ''}${data.body}`);
  
  Linking.openURL(`fb-messenger://share?text=${text}`).catch(() => {
    Share.share({
      message: data.body,
      title: data.subject,
    });
  });
}

/**
 * Share via SMS
 */
export function shareViaSMS(data: ShareData) {
  const body = encodeURIComponent(data.body);
  Linking.openURL(`sms:?body=${body}`).catch(() => {
    Share.share({
      message: data.body,
      title: data.subject,
    });
  });
}

/**
 * Share via Instagram (if possible)
 */
export function shareViaInstagram(data: ShareData) {
  const text = encodeURIComponent(`${data.subject ? data.subject + '\n\n' : ''}${data.body}`);
  Linking.openURL(`instagram://share?text=${text}`).catch(() => {
    Linking.openURL(`https://www.instagram.com/`).catch(() => {
      Share.share({
        message: data.body,
        title: data.subject,
      });
    });
  });
}

/**
 * Share via Telegram
 */
export function shareViaTelegram(data: ShareData) {
  const text = encodeURIComponent(`${data.subject ? data.subject + '\n\n' : ''}${data.body}`);
  Linking.openURL(`tg://msg?text=${text}`).catch(() => {
    Linking.openURL(`https://t.me/share/url?url=&text=${text}`).catch(() => {
      Share.share({
        message: data.body,
        title: data.subject,
      });
    });
  });
}

/**
 * Generic system share
 */
export function systemShare(data: ShareData) {
  Share.share({
    message: data.body,
    title: data.subject,
  });
}

/**
 * Share menu with multiple options - returns the menu options array
 * to use with MenuOptions component
 */
export function getShareMenuOptions(
  data: ShareData,
  onShareComplete?: (method: string) => void
) {
  return [
    {
      label: 'Correo Electrónico',
      icon: '📧',
      onPress: () => {
        shareViaEmail(data);
        onShareComplete?.('email');
      },
    },
    {
      label: 'WhatsApp',
      icon: '💬',
      onPress: () => {
        shareViaWhatsApp(data);
        onShareComplete?.('whatsapp');
      },
    },
    {
      label: 'Facebook',
      icon: '📘',
      onPress: () => {
        shareViaFacebook(data);
        onShareComplete?.('facebook');
      },
    },
    {
      label: 'Messenger',
      icon: '💭',
      onPress: () => {
        shareViaMessenger(data);
        onShareComplete?.('messenger');
      },
    },
    {
      label: 'Instagram',
      icon: '📸',
      onPress: () => {
        shareViaInstagram(data);
        onShareComplete?.('instagram');
      },
    },
    {
      label: 'Telegram',
      icon: '✈️',
      onPress: () => {
        shareViaTelegram(data);
        onShareComplete?.('telegram');
      },
    },
    {
      label: 'SMS',
      icon: '📱',
      onPress: () => {
        shareViaSMS(data);
        onShareComplete?.('sms');
      },
    },
    {
      label: 'Compartir...',
      icon: '📤',
      onPress: () => {
        systemShare(data);
        onShareComplete?.('system');
      },
    },
  ];
}
