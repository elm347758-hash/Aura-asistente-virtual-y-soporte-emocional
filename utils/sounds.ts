
// Librería de sonidos para la experiencia Aura
// Usamos sonidos cortos y sutiles para no saturar
export const SOUND_LIBRARY = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.m4a', // Click futurista suave
  hover: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.m4a', // Swoosh muy suave
  success: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.m4a', // Campanada etérea de éxito
  bubble: 'https://assets.mixkit.co/active_storage/sfx/209/209-preview.m4a', // Pop suave (para mensajes)
  magic: 'https://assets.mixkit.co/active_storage/sfx/1360/1360-preview.m4a', // Revelación mágica (Wisdom)
  activate: 'https://assets.mixkit.co/active_storage/sfx/1489/1489-preview.m4a', // Power up (Micrófono)
  switch: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.m4a', // Transición de pestaña
  write: 'https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.m4a', // Sonido sutil de guardado
  thinking: 'https://assets.mixkit.co/active_storage/sfx/899/899-preview.m4a', // Zumbido digital sutil (loop)
};

type SoundKey = keyof typeof SOUND_LIBRARY;

// Cache para evitar recargar el audio constantemente
const audioCache: Partial<Record<SoundKey, HTMLAudioElement>> = {};

export const playFx = (key: SoundKey, volume: number = 0.4) => {
  try {
    let audio = audioCache[key];
    
    if (!audio) {
      audio = new Audio(SOUND_LIBRARY[key]);
      audioCache[key] = audio;
    } else {
      audio.currentTime = 0; // Reiniciar si ya se estaba reproduciendo
    }

    audio.volume = volume;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        // Ignorar errores de autoplay (común si no hubo interacción previa)
        console.debug('Audio play prevented:', error);
      });
    }
  } catch (e) {
    console.warn("Error playing sound", e);
  }
};
