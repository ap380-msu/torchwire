// The pages on the torchwire.org home page, in the order they show.
// To add a page, copy one block, change it, and keep the comma between blocks.
//   name     the tile's title
//   url      where it goes: a folder here ("rocks/") or a full address ("https://recipes.torchwire.org/")
//   about    one short line under the title
//   picture  optional: a picture in this site ("img/tin.jpg"); without one the tile shows the first letter
//   family   optional: true shows the tile only to signed-in family members (the page keeps its own rules)
window.TORCHWIRE_PAGES = [
  { name: "Recipe Box", url: "https://recipes.torchwire.org/", about: "The family's recipes and cooking notes.", picture: "img/tin.jpg" },
  { name: "Cool Rocks", url: "rocks/", about: "Petoskey stones and other Torch Lake finds.", picture: "rocks/img/stone.svg", square: true },
];

// The family sign-in: the same Supabase project as the Recipe Box and Cool Rocks.
window.TORCHWIRE_CONFIG = {
  supabaseUrl: "https://cehitaajgyozdptczksr.supabase.co",
  supabaseKey: "sb_publishable_XNbFY-RGLOJD0oL1NLixLA_ILhHyWeK",   // publishable key (meant to be public)
};
