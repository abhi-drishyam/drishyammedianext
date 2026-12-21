// Temporary photos, used on /pricing/weddings and /portfolio/shoot. wide: landscape shot, shown in a wider card.
export const WEDDING_PHOTOS = [
  { file: 'couple-walking-on-beach', alt: 'Bride and groom walking hand in hand on the beach' },
  { file: 'ring-exchange', alt: 'Ring being placed on the bride\'s finger', wide: true },
  { file: 'couple-dip-kiss', alt: 'Groom dipping the bride for a kiss by the water' },
  { file: 'bride-smiling-at-ceremony', alt: 'Bride smiling at the groom during a beach ceremony' },
  { file: 'family-group-on-beach', alt: 'Family group photo with the couple on the beach', wide: true },
  { file: 'couple-looking-at-water', alt: 'Couple standing in the shallows, looking out over the water' },
  { file: 'couple-thumbs-up', alt: 'Groom giving two thumbs up to the bride' },
  { file: 'photo-booth-props', alt: 'Guests posing with photo booth props', wide: true },
  { file: 'first-kiss', alt: 'Bride and groom kissing and embracing on the beach' },
  { file: 'reception-dancing', alt: 'Bride and friends dancing at the reception', wide: true },
  { file: 'couple-with-bouquet', alt: 'Couple about to kiss, the bride holding her bouquet' },
  { file: 'photo-booth-kiss', alt: 'Two guests kissing the groom on the cheek at the photo booth', wide: true },
].map(({ file, alt, wide }) => ({ src: `/image/wedding/${file}.webp`, alt, wide, label: '' }));
