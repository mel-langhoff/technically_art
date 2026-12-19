import butterfly from './butterfly.webp'
import aspens from './aspens.webp'
import winter from './winter.webp'

export const chapters = [
  {
    title: 'Your First Rehearsal', subject: 'A first stencil',
    intro: 'Try a butterfly for your first piece. You can lose half the markings on a wing and still know exactly what it is.',
    art: [butterfly, 'A butterfly reduced to its outline and wing markings'],
    notes: [
      ['Pick a size', 'Draw a rectangle on paper the size of your engraving. Leave room at the edges for a rim, a bevel or the lip of a frame.'],
      ['Find the essential lines', 'Open the butterfly in Art of the Act. Compare the photograph with the stencil. The leaves disappear, but the long antennae and scalloped wing edges carry the shape.'],
      ['Make a paper proof', 'Sketch the outline inside your rectangle. Add just three wing markings. Step back and decide what else the piece needs. That decision is yours to make.'],
    ],
    link: ['gallery', 'Compare the five examples'],
  },
  {
    title: 'Casting Call', subject: 'Choosing a photograph',
    intro: 'Shrink the photo until it fits in the palm of your hand. What can you still recognize? Those shapes are a good place to start.',
    art: [aspens, 'Aspen branches framing an open patch of sky'],
    notes: [
      ['Portraits', 'Look for a clear jawline and light in the eyes. If the hair blends into a dark wall, try another frame from the same sitting.'],
      ['Pets and wildlife', 'A clean profile tells you more than a hundred little fur strokes. Check the tips of the ears, the nose and the angle of the head.'],
      ['Landscapes', 'Look at the white opening between these aspens. The shape of the sky makes the canopy readable. Keep that opening when you crop.'],
    ],
    link: ['gallery', 'Study the original photographs'],
  },
  {
    title: 'Finding Your Style', subject: 'Line, shadow and texture',
    intro: 'Imagine drawing the same leaf three ways. Start with its outline, fill one side in black, then try a shadow made entirely of dots.',
    notes: [
      ['Fine Line or Naturalist', 'Use Fine Line for a spare outline and a few veins. Choose Naturalist when the way those veins branch is part of the subject.'],
      ['The Dylan or Woodcut', 'The Dylan groups dark areas into bold shadows. Woodcut breaks them into rhythmic strokes that follow the form.'],
      ['Stipple or Art Nouveau', 'Bring dots closer together to deepen a stippled shadow. For Art Nouveau, extend the stem into a sweeping curve that frames the leaf.'],
    ],
    aside: 'Style presets are planned. Try these approaches on paper while the desktop tools are in development.',
    link: ['features', 'See the style roadmap'],
  },
  {
    title: 'Stage Directions', subject: 'Editing a stencil',
    intro: 'A stencil is a set of decisions. Start with the outline, then spend your detail where you want someone to look first.',
    art: [winter, 'A winding road bordered by dark trees and open snow'],
    notes: [
      ['Trace the path', 'In Winter Road, follow the bend from the bottom edge toward the trees. Keep those long curves continuous. A few gaps in the pines matter much less.'],
      ['Protect small gaps', 'On a paper copy, thicken one line at a time. If two marks merge, open the gap or drop the weaker mark.'],
      ['Check the shadows', 'Cover a dark patch with a scrap of white paper. If the scene reads more clearly, leave that area open. Save the first version for comparison.'],
    ],
    link: ['gallery', 'Inspect Winter Road'],
  },
  {
    title: 'Preparing for Opening Night', subject: 'Sizing and printing',
    intro: 'One small ruler check can save you a second print. Try this with a 4 × 6 inch design in your usual print software.',
    notes: [
      ['Measure the usable area', 'A quarter-inch margin on each side of a 4 × 6 inch pane leaves 3½ × 5½ inches for the design. Keep the proportions locked when resizing.'],
      ['Print a scale check', 'Add a one-inch square beside the drawing. Print at actual size on a sheet large enough for both. Measure the square. If it is off, check for “Fit to page” or automatic scaling.'],
      ['Check the direction', 'Write an R on a paper test. Hold it in the same position as your pattern and look from the finished viewing side. If it reads backward, mirror the pattern once.'],
    ],
    aside: 'Understudy’s print studio is planned. These checks work with a paper pattern today.',
    link: ['features', 'View planned export options'],
  },
  {
    title: 'Tools of the Trade', subject: 'Designing for the material',
    intro: 'Before committing to a surface, make two paper studies. Use dark marks on pale paper for one and a white pencil on dark paper for the other.',
    notes: [
      ['Glass', 'Place the light-on-dark study behind a clear pane. Look at it against the background you expect to use. A delicate highlight can vanish against a bright window.'],
      ['Wood and bone', 'For pyrography, think in dark marks. Let the unmarked surface supply the light. On wood, notice where a strong grain line competes with the drawing.'],
      ['Ceramic and metal', 'Wrap a paper copy around the mug or tumbler. Mark where the design disappears around the curve. Keep the eyes of a portrait inside the area you can see at once.'],
    ],
    aside: 'On the pattern, write down which color means “mark this area.” It is surprisingly easy to lose track after an inversion.',
    link: ['about', 'Meet the artist'],
  },
  {
    title: 'Technical Notes', subject: 'Windows and troubleshooting',
    intro: 'Understudy is being built in Python for Windows. The local generator works. The desktop interface is still in development.',
    notes: [
      ['What has run so far?', 'Local AI generation, GPU acceleration and batch processing have worked in development. One five-image run averaged 22.12 seconds per image. Your timing will depend on the computer and settings.'],
      ['Why did a detail disappear?', 'Compare the output with the original at the same size. If a face occupies a tiny corner of a photo, try a closer crop before generating another version.'],
      ['What hardware do I need?', 'Minimum specifications and CPU support have yet to be confirmed. Check the Box Office for release information before planning a hardware upgrade.'],
    ],
    link: ['download', 'Visit the Box Office'],
  },
  {
    title: 'Frequently Asked Questions', subject: 'Cost, privacy and release',
    intro: 'A few things worth knowing before you plan a project around Understudy.',
    notes: [
      ['Will it cost anything?', 'The plan is a free Windows app with no recurring generation fees or required account.'],
      ['Where do my photos go?', 'The local generator processes images on your computer. It runs offline without a cloud image service or an API key.'],
      ['Can I try it on this site?', 'The gallery shows five examples you can compare. The website does not process your photos.'],
      ['Can I sell pieces I make?', 'Release licensing terms are still being decided. For work you plan to sell, start with your own photographs or images you have permission to use.'],
      ['Where can I ask Mel a question?', 'Visit the Green Room or email hellodarling@understudyitstechnically.art.'],
    ],
    link: ['contact', 'Visit the Green Room'],
  },
]
