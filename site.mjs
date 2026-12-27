// All page text and settings live here.
export const site = {
  name: 'Totems Lab',
  // The GitHub account that hosts the site.
  // It sets the public address (https://<account>.github.io) and turns on the GitHub links and the sitemap.
  account: 'totems-lab',
  tagline: 'An open research community for telling real from fake, in faces and in documents.',
  founder: { name: 'Haswin Pratama', url: 'https://haswinpratama.github.io', contact: 'https://www.linkedin.com/in/haswinpratama' },
};

// A figure is a list of cells: [drawing from art.mjs, title, caption, 'real' | 'fake' | '']
export const topics = [
  { slug: 'face-anti-spoofing', title: 'Face anti-spoofing', colour: 'teal', cover: 'live',
    question: 'Is someone really there?',
    summary: 'A camera sees a face. It could be a person, or a printed photo, a phone screen or a mask held in front of the lens.',
    sections: [
      { heading: 'The dream is built in front of the camera',
        text: 'Holding a copy of a face up to a camera is called a presentation attack. The camera works perfectly and records exactly what it sees. What it sees just isn’t a person.',
        cells: [['live', 'A live person', 'Skin, depth and small natural movements.', 'real'], ['print', 'A printed photo', 'Flat. When it tilts, the whole face tilts with it.', 'fake'], ['replay', 'A replayed video', 'It moves, but a screen adds its own pattern.', 'fake'], ['mask', 'A mask', 'It has depth, but there is someone else underneath.', 'fake']] },
      { heading: 'What we look for',
        text: 'Some clues are visible in a single frame: print texture, screen patterns, odd reflections. Others only appear over time, such as the way a live face shifts in depth as it turns while a flat copy moves as one piece.' },
      { heading: 'What is still hard',
        text: 'A model can do very well on the kinds of attack it was trained on, then fail on a new camera, new lighting or a material it has never seen. Testing on data from somewhere else is how we find out.' },
    ] },
  { slug: 'deepfake-detection', title: 'Deepfake detection', colour: 'khaki', cover: 'swap',
    question: 'Did this really happen?',
    summary: 'Software can replace a face, change its expression or generate one from nothing. The person in the video may never have been there.',
    sections: [
      { heading: 'The dream is built inside the image',
        text: 'A spoof is a physical object shown to a camera. A deepfake is a change to the picture itself, so there is no paper or screen to find. The evidence is in the pixels and in how they change.',
        cells: [['live', 'An untouched face', 'Colour, light and sharpness agree across the face.', 'real'], ['swap', 'A swapped face', 'The new face is blended in, and the join can leave traces.', 'fake'], ['jitter', 'A face over time', 'Details can shift or flicker between frames.', 'fake']] },
      { heading: 'What we look for',
        text: 'Within a frame: blending edges, mismatched light, and traces left by the software that made the image. Across frames: features that drift, flicker or fall out of step with the rest of the head.' },
      { heading: 'What is still hard',
        text: 'New generators remove the faults that older detectors relied on, and sharing a video online compresses away fine evidence. A detector is useful only if it holds up against methods it hasn’t met.' },
    ] },
  { slug: 'document-forgery', title: 'Document forgery', colour: 'tan', cover: 'card',
    question: 'Is this document what it claims to be?',
    summary: 'Important documents such as ID cards are often checked from a photo. That photo could show a genuine card, an altered one or only a copy.',
    sections: [
      { heading: 'The dream is built on a trusted page',
        text: 'A forged document borrows trust from a real one. Often most of the card is right, and only one small part is a lie.',
        cells: [['card', 'A genuine card', 'Print, pattern and layout all agree.', 'real'], ['cardphoto', 'A replaced photo', 'The portrait does not sit in the background pattern.', 'fake'], ['cardtext', 'Altered text', 'One field differs in weight, spacing or alignment.', 'fake'], ['cardscreen', 'A copy on a screen', 'The card may be genuine, but it isn’t the one being held.', 'fake']] },
      { heading: 'What we look for',
        text: 'Breaks in the background pattern, letters that don’t match their neighbours, areas with different noise or compression, and signs that the camera is looking at a screen or a printout instead of the card.' },
      { heading: 'What is still hard',
        text: 'Genuine ID cards are private, so good public data is scarce. We want to work with mock or synthetic documents and shared test methods, never with anyone’s real identity papers.' },
    ] },
];

export const totems = [
  { icon: 'eye', name: 'The close look', type: 'Spatial models', reads: 'One image, in fine detail', good: 'Print texture, screen patterns, blending edges and altered text.', blind: 'A very clean fake, or an image too blurred or compressed to hold detail.' },
  { icon: 'time', name: 'The long look', type: 'Temporal models', reads: 'A sequence of frames', good: 'Unnatural movement, flicker, and flat objects that move as one piece.', blind: 'Still images, very short clips and fakes that move convincingly.' },
  { icon: 'wave', name: 'The hidden pattern', type: 'Frequency models', reads: 'Repeating patterns in an image, separated by scale', good: 'Screen interference and regular traces left by some image generators.', blind: 'Resizing and compression, which can erase or imitate those patterns.' },
  { icon: 'both', name: 'Both at once', type: 'Spatio-temporal models', reads: 'Detail and movement together', good: 'Attacks that look right in one frame but not over time, or the reverse.', blind: 'It needs video, more computing power and more varied training data.' },
  { icon: 'doc', name: 'The odd one out', type: 'Document forensics models', reads: 'Whether every part of a document agrees with the rest', good: 'Replaced photos, edited fields and pasted areas.', blind: 'A document forged as a whole, where everything agrees and all of it is false.' },
];
