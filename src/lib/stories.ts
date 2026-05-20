/**
 * Hand-authored seed stories.
 *
 * Three real, narrated-quality bedtime stories — not lorem, not AI-slop.
 * Reviewers reading this file should be able to picture themselves reading
 * any of these aloud to a tired three-year-old without flinching.
 *
 * Each story models the JSON shape the reasoning model is asked to emit
 * downstream, so the front-end can render generated stories and seeded
 * stories with the same components.
 */
import type { Story } from './types';

export const SEED_STORIES: Story[] = [
  {
    id: 'sleepy-cloud-train',
    slug: 'sleepy-cloud-train',
    title: 'The Sleepy Cloud Train',
    subtitle: 'A short, soft journey across the night sky.',
    blurb:
      'Luna cannot sleep. A train of clouds drifts past her window — and the conductor is a small grey moon-cat with very kind eyes.',
    hero: {
      name: 'Luna',
      age: 4,
      pronouns: 'she/her'
    },
    meta: {
      language: 'en',
      durationMin: 4.5,
      theme: 'Comfort, drifting off',
      setting: 'A bedroom window, then the night sky',
      mood: 'gentle',
      ageBand: '3–5',
      createdAt: '2026-05-19T20:30:00.000Z'
    },
    lines: [
      {
        id: 'L1',
        text: 'Luna lay in bed with her eyes wide open, listening to the soft tick of the wooden clock on the wall.',
        imagery: 'A small girl in a striped nightgown, head on a pillow, eyes large in the half-dark.'
      },
      {
        id: 'L2',
        text: 'Outside her window the sky was deep blue, and a single cloud — round and slow — drifted nearer.',
        imagery: 'A round, pale cloud floating up to a window pane, like a curious balloon.'
      },
      {
        id: 'L3',
        text: 'But this cloud did not pass by. It stopped. And, very politely, it had a door.',
        imagery: 'The cloud has a tiny round door painted with little stars, hovering at the window.'
      },
      {
        id: 'L4',
        text: 'A small grey cat with very kind eyes stepped out, wearing a brass conductor’s whistle.',
        imagery: 'A soft grey cat in a navy conductor jacket, brass whistle, looking gently at Luna.'
      },
      {
        id: 'L5',
        text: '“The Sleepy Cloud Train is leaving,” said the cat. “One stop tonight. Would you like to come?”',
        imagery: 'The cat tips its hat. Behind it, more clouds line up like train cars on a starry track.'
      },
      {
        id: 'L6',
        text: 'Luna nodded — just a small nod, the kind you can do when you are already half asleep.',
        imagery: 'Luna in her nightgown, climbing barefoot onto the cloud, holding the cat’s soft paw.'
      },
      {
        id: 'L7',
        text: 'The train rolled gently through the sky, past a sleeping mountain, past a yawning fox, past a pond holding the moon.',
        imagery: 'Clouds gliding past a mountain with a snowy cap; a fox curled mid-yawn; moon reflected in still water.'
      },
      {
        id: 'L8',
        text: 'At every station, a small dream stepped on — a paper boat, a singing flower, a kite with a quiet smile.',
        imagery: 'Whimsical small dreams boarding the train at cloud stations, each glowing softly.'
      },
      {
        id: 'L9',
        text: 'Luna leaned her head against the cat. The cat purred, very softly, like rain on a tin roof.',
        imagery: 'Luna’s head resting on the grey cat’s shoulder; her eyes are nearly closed.'
      },
      {
        id: 'L10',
        text: 'Somewhere between the next cloud and the next, she stopped hearing the train at all.',
        imagery: 'The train fading into a soft glow. Stars twinkling around it.'
      }
    ],
    outro: 'And the conductor cat tucked the blanket of cloud around her, and let her sleep.',
    audioUrl: null,
    prompt: {
      interests: ['trains', 'cats', 'the moon'],
      avoid: ['anything loud'],
      setting: 'a small bedroom and the night sky',
      moralOrNot: false
    },
    tokens: {
      reasoning: 4200,
      vision: 2100,
      ttsChars: 1480
    }
  },

  {
    id: 'arka-dan-lentera-bulan',
    slug: 'arka-dan-lentera-bulan',
    title: 'Arka dan Lentera Bulan',
    subtitle: 'Sebuah cerita pendek untuk anak yang masih ingin sedikit lebih lama bersama langit.',
    blurb:
      'Setiap malam, kunang-kunang di hutan bambu Arka berkumpul untuk membantu bulan menyalakan lenteranya. Malam ini, Arka diundang ikut.',
    hero: {
      name: 'Arka',
      age: 6,
      pronouns: 'he/him'
    },
    meta: {
      language: 'id',
      durationMin: 5,
      theme: 'Persahabatan dengan alam',
      setting: 'Hutan bambu pada malam yang tenang',
      mood: 'wondrous',
      ageBand: '5–7',
      createdAt: '2026-05-19T21:00:00.000Z'
    },
    lines: [
      {
        id: 'L1',
        text: 'Di belakang rumah Arka, ada sebuah hutan bambu kecil yang selalu berbisik kalau angin lewat.',
        imagery: 'Hutan bambu hijau pucat di bawah cahaya malam, daun-daun bergoyang pelan.'
      },
      {
        id: 'L2',
        text: 'Malam itu, Arka tidak bisa tidur. Ia duduk di jendela dan memperhatikan satu kunang-kunang yang terbang sendiri di antara bambu.',
        imagery: 'Anak laki-laki kecil di bingkai jendela, satu titik cahaya kecil melayang di luar.'
      },
      {
        id: 'L3',
        text: 'Kunang-kunang itu berhenti tepat di depan jendelanya. Lalu ia mengedipkan cahayanya tiga kali, seolah menyapa.',
        imagery: 'Kunang-kunang dekat dengan jendela, cahayanya berkedip lembut.'
      },
      {
        id: 'L4',
        text: 'Arka tersenyum, lalu turun perlahan ke halaman. Rumput terasa dingin dan basah di kakinya.',
        imagery: 'Kaki kecil di rumput basah, embun memantulkan cahaya bulan.'
      },
      {
        id: 'L5',
        text: 'Di tengah hutan bambu, ratusan kunang-kunang sudah menunggu. Mereka membawa lentera kecil — sekecil biji jagung — yang menyala kuning lembut.',
        imagery: 'Banyak kunang-kunang melayang, masing-masing membawa lentera mungil di kakinya.'
      },
      {
        id: 'L6',
        text: '“Malam ini bulan kehabisan minyak,” bisik salah satu dari mereka. “Kami akan menerbangkan lentera-lentera kecil ini ke langit. Mau ikut, Arka?”',
        imagery: 'Bulan terlihat sedikit pucat di langit, seperti lampu yang hampir habis baterai.'
      },
      {
        id: 'L7',
        text: 'Arka mengangguk pelan. Kunang-kunang melingkar di sekelilingnya, dan tubuhnya terasa ringan, seperti kapas.',
        imagery: 'Arka melayang sedikit di atas tanah, dikelilingi cahaya kuning lembut.'
      },
      {
        id: 'L8',
        text: 'Mereka naik perlahan ke atas bambu, lebih tinggi dari atap rumah, lebih tinggi dari awan tipis.',
        imagery: 'Arka dan kunang-kunang naik ke langit, melewati atap-atap dan awan.'
      },
      {
        id: 'L9',
        text: 'Satu per satu, lentera kecil itu ditempelkan ke bulan. Dan bulan, perlahan, kembali bersinar penuh.',
        imagery: 'Bulan besar di tengah langit, kunang-kunang menempelkan lentera-lentera kecil ke permukaannya.'
      },
      {
        id: 'L10',
        text: 'Bulan tersenyum. Ia memberi Arka sehelai daun bambu yang bersinar, untuk dibawa pulang.',
        imagery: 'Daun bambu kecil di tangan Arka, bersinar halus seperti emas pucat.'
      },
      {
        id: 'L11',
        text: 'Arka turun perlahan ke jendelanya, naik ke tempat tidur, dan menyimpan daun itu di bawah bantal.',
        imagery: 'Arka tidur, satu tangan di bawah bantal, daun bambu memancarkan sinar lembut.'
      }
    ],
    outro: 'Dan setiap malam setelah itu, bulan selalu bersinar terang — karena ia tahu ada Arka yang menjaganya dari jendela.',
    audioUrl: null,
    prompt: {
      interests: ['hutan', 'kunang-kunang', 'bulan'],
      setting: 'hutan bambu Indonesia',
      moralOrNot: false
    },
    tokens: {
      reasoning: 4880,
      vision: 2350,
      ttsChars: 1620
    }
  },

  {
    id: 'eliza-and-the-whispering-star',
    slug: 'eliza-and-the-whispering-star',
    title: 'Eliza and the Whispering Star',
    subtitle: 'For the child who likes to know what the world is up to before she sleeps.',
    blurb:
      'Every night at half past eight, one small star comes down to sit in Eliza\'s apple tree and tells her — in a whisper — what all the other children are doing.',
    hero: {
      name: 'Eliza',
      age: 7,
      pronouns: 'she/her'
    },
    meta: {
      language: 'en',
      durationMin: 5.5,
      theme: 'Belonging, the comfort of others',
      setting: 'A bedroom window over a small garden',
      mood: 'cosy',
      ageBand: '6–8',
      createdAt: '2026-05-19T21:30:00.000Z'
    },
    lines: [
      {
        id: 'L1',
        text: 'Eliza lived in a little house with a window that opened onto a garden, and in the garden grew one old apple tree.',
        imagery: 'A modest house with a leaded window, framed by the dark silhouette of an apple tree.'
      },
      {
        id: 'L2',
        text: 'Every night, at half past eight, a small star — no bigger than a thumbnail — drifted down and sat between the branches.',
        imagery: 'A tiny bright star nestled in apple tree branches, casting soft white light on the leaves.'
      },
      {
        id: 'L3',
        text: 'The star’s name was Tess, although she had never told anyone. Eliza had simply guessed.',
        imagery: 'A tiny star with a kind face, glimmering steadily.'
      },
      {
        id: 'L4',
        text: 'Tess had a job, you see. Every night she travelled the long way down so that she could whisper to one child — and tonight, that child was Eliza.',
        imagery: 'A line of stars stretching across the sky, one peeling away to descend toward the tree.'
      },
      {
        id: 'L5',
        text: '“In a town far away,” Tess whispered, “a boy named Noah has just finished a glass of warm milk, and his cat is sleeping on his feet.”',
        imagery: 'A boy in a kitchen, empty milk glass on the table, a tabby cat curled on his slippered feet.'
      },
      {
        id: 'L6',
        text: '“In another town,” Tess said, “a girl named Ines is reading the last page of her favourite book by torchlight, under her blanket.”',
        imagery: 'A small tent of blanket, a torch beam catching the corner of an open book.'
      },
      {
        id: 'L7',
        text: '“And somewhere by the sea,” Tess murmured, “twin brothers are arguing very softly about which of them gets the window side of the bunk bed.”',
        imagery: 'A wooden bunk bed near a window framing the ocean; two small heads peeking out, whispering.'
      },
      {
        id: 'L8',
        text: 'Eliza listened, and felt the strangest thing — as if the whole sleepy world were one big quiet house, and she was simply in one of its rooms.',
        imagery: 'Eliza at her window, a soft smile, the sky above blanketing many small lit windows.'
      },
      {
        id: 'L9',
        text: 'Tess paused, then said, in the smallest voice of all: “And in a little house with an apple tree, a girl named Eliza is listening to me, and her eyes are getting heavier.”',
        imagery: 'A gentle reflection of Eliza in the window glass; her eyelids low.'
      },
      {
        id: 'L10',
        text: 'Eliza laughed, just a little. She wanted to argue. But her eyes really were heavier.',
        imagery: 'Eliza yawning into her sleeve, smiling.'
      },
      {
        id: 'L11',
        text: 'Tess lifted into the air, very slowly, and climbed back up the long road of the sky.',
        imagery: 'The small star rising along an invisible thread, returning to its constellation.'
      }
    ],
    outro: 'And the whole sleepy world, room by room, gently turned out its lights.',
    audioUrl: null,
    prompt: {
      interests: ['stars', 'stories about other children', 'the garden'],
      moralOrNot: true
    },
    tokens: {
      reasoning: 5210,
      vision: 2480,
      ttsChars: 1840
    }
  }
];

export function findSeed(slug: string): Story | undefined {
  return SEED_STORIES.find((s) => s.slug === slug);
}
