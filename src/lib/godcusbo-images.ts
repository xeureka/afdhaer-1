export const godcusboAboutImages = [
  "media/godusbo-building.jpg", "media/people-at-event.jpg", "media/leadership-event.jpg", "media/award-event.jpg", "media/people-event.jpg", "media/official-document.jpg",
];

export const godcusboProductImages = [
  "media/product-display.jpg", "media/iodized-pack.jpg", "media/salt-in-hand.jpg", "media/salt-pack.jpg",
];

export const godcusboWorksImages = [
  "media/reserve-building.jpg", "media/production-site.jpg", "media/salt-in-hand.jpg", "media/salt-pack.jpg", "media/godusbo-building.jpg", "media/people-at-event.jpg",
];

export const godcusboTeamImages = [
  "media/leadership-event.jpg", "media/people-at-event.jpg", "media/award-event.jpg",
];

export const godcusboHomeImages = [...godcusboProductImages, ...godcusboWorksImages.slice(1, 4), ...godcusboAboutImages.slice(3, 6)];
export const godcusboImages = [...godcusboAboutImages, ...godcusboProductImages, ...godcusboWorksImages, ...godcusboTeamImages];
