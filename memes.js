/* ADD YOUR OWN MEMES HERE
   1. Drop an image into the memes/ folder (square ones fit best)
   2. Add a line like:  { img: "memes/minami.jpg", alt: "Minami looking confused" },
   They turn up at random across the site. To pin one to a spot, put data-meme="memes/minami.jpg" on that part of the page,
   and data-caption="..." if you want a caption.
   The others are drawn in code: pick a face (happy, cry, shock, smug, dead) and two lines of text. */
const MEMES = [
  { img: "memes/pout.jpg", alt: "Pouting in a recording booth with headphones on" },
  { img: "memes/scream.jpg", alt: "Screaming at the camera in the dark" },
  { img: "memes/steal.jpg", alt: "Smiling, with the subtitle: Did you steal from me?" },
  { img: "memes/hanbok.jpg", alt: "Grinning in a pink and green hanbok, brush in hand" },
  { img: "memes/geoje.jpg", alt: "Unimpressed in headphones, with the subtitle: Geoje Yaho ??????" },
  { img: "memes/gym.jpg", alt: "Three people looking lost in a gym, with the subtitle: But now, that" },
  { img: "memes/sign.jpg", alt: "Proudly holding up a big sheet of Korean calligraphy" },
  { img: "memes/cat.jpg", alt: "A blank stare above a doodle of a sweating white cat" },
  { img: "memes/my-heart.jpg", alt: "Posing with both hands raised in a white My Heart top" },
  { img: "memes/squint.jpg", alt: "Frowning right into the camera in a backwards cap and headphones" },
  { face: "happy", top: "LOVE ATTACK", bottom: "on loop. again." },
  { face: "cry",   top: "pipeline passed", bottom: "on my laptop" },
  { face: "shock", top: "429", bottom: "too many requests" },
  { face: "smug",  top: "just one more", bottom: "fancam then I'll code" },
  { face: "dead",  top: "55 GB of RAM", bottom: "for a movie recommender" },
  { face: "smug",  top: "SELECT *", bottom: "FROM rescene" },
  { face: "shock", top: "comeback teaser", bottom: "at midnight?!" },
  { face: "happy", top: "smells like", bottom: "clean data" },
];
