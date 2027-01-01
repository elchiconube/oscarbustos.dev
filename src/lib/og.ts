import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export interface OgImageOptions {
  title: string;
  description?: string;
  /** Ruta dentro de public/ de una portada vertical que se dibuja sobre el orbe. */
  cover?: string;
}

type Style = Record<string, string | number>;
type Node = { type: string; props: Record<string, unknown> };

const h = (type: string, style: Style, children?: unknown, props = {}): Node => ({
  type,
  props: { style, children, ...props },
});

// Las rutas parten de la raíz del proyecto: al compilar, este módulo se ejecuta desde dist/.
const fromRoot = (...segments: string[]) => path.join(process.cwd(), ...segments);

/* Satori no admite woff2 ni fuentes variables: son instancias estáticas de las fuentes de la web. */
const loadFont = (file: string) => readFile(fromRoot('src/assets/fonts', `${file}.ttf`));

const fonts = Promise.all([
  loadFont('Fraunces-Display-Medium'),
  loadFont('Fraunces-Text-Medium'),
  loadFont('Nunito-Regular'),
]).then(([display, text, sans]) => [
  { name: 'Fraunces Display', data: display, weight: 500 as const, style: 'normal' as const },
  { name: 'Fraunces Text', data: text, weight: 500 as const, style: 'normal' as const },
  { name: 'Nunito', data: sans, weight: 400 as const, style: 'normal' as const },
]);

// Satori tampoco decodifica webp, así que las imágenes se pasan a PNG.
const loadImage = async (file: string, width: number) => {
  const png = await sharp(fromRoot('public', file)).resize({ width }).png().toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
};

const avatar = loadImage('oscar-bustos.webp', 144);

const titleSize = (title: string) => {
  if (title.length <= 18) return 112;
  if (title.length <= 50) return 74;
  return 67;
};

export async function renderOgImage({ title, description, cover }: OgImageOptions) {
  const svg = await satori(
    h(
      'div',
      {
        display: 'flex',
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#121212',
        color: '#ececec',
        fontFamily: 'Nunito',
      },
      [
        h('div', {
          position: 'absolute',
          top: -5,
          right: -270,
          width: 640,
          height: 640,
          borderRadius: 320,
          backgroundImage:
            'linear-gradient(135deg, #4AB1F1 8%, #566CEC 28%, #D749AF 60%, #FF7C51 92%)',
        }),
        cover &&
          h(
            'img',
            {
              position: 'absolute',
              top: 90,
              right: 56,
              width: 315,
              height: 450,
              borderRadius: 6,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
            },
            undefined,
            { src: await loadImage(cover, 630), width: 315, height: 450 }
          ),
        h(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 834,
            padding: '56px 0 62px 64px',
          },
          [
            h('div', { display: 'flex', flexDirection: 'column' }, [
              h(
                'div',
                {
                  display: 'block',
                  // Deja aire antes del orbe y de la portada, que empiezan hacia x = 830.
                  maxWidth: 730,
                  fontFamily: 'Fraunces Display',
                  fontSize: titleSize(title),
                  letterSpacing: '-0.018em',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                },
                title
              ),
              description &&
                h(
                  'div',
                  {
                    display: 'block',
                    maxWidth: 660,
                    marginTop: 24,
                    fontSize: 36,
                    lineHeight: 1.3,
                    opacity: 0.85,
                    textWrap: 'balance',
                  },
                  description
                ),
            ]),
            h('div', { display: 'flex', alignItems: 'center' }, [
              h('img', { width: 72, height: 72, borderRadius: 36 }, undefined, {
                src: await avatar,
                width: 72,
                height: 72,
              }),
              h('div', { display: 'flex', flexDirection: 'column', marginLeft: 20 }, [
                h('div', { fontFamily: 'Fraunces Text', fontSize: 30 }, 'Oscar Bustos'),
                h('div', { fontSize: 26, opacity: 0.68 }, 'oscarbustos.dev'),
              ]),
            ]),
          ]
        ),
      ]
    ) as Parameters<typeof satori>[0],
    { width: OG_WIDTH, height: OG_HEIGHT, fonts: await fonts }
  );

  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
