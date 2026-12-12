// Each island has its own physical platform; shared by the route and repeat games.
export const lessonPlatforms = Object.freeze({
  1: '/IGRA-SCHOOL-WEB/lesson02/jump-island-0.webp',
  2: '/IGRA-SCHOOL-WEB/lesson12/cloud-platform.png.webp',
  3: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-03.webp',
  4: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-04.webp',
  5: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-05.webp',
  6: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-06.webp',
  7: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-07.webp',
  8: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-08.webp',
  9: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-09.webp',
  10: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-10.webp',
  11: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-11.webp',
  12: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-12.webp',
  13: '/IGRA-SCHOOL-WEB/lesson13/dock-platform.png.webp',
  14: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-14.webp',
  15: '/IGRA-SCHOOL-WEB/mechanics-art/platform-lesson-15.webp',
});
export const platformArt = lesson => lessonPlatforms[Number(lesson)] || lessonPlatforms[1];
export const widePlatform = lesson => ![1, 2, 13].includes(Number(lesson));
