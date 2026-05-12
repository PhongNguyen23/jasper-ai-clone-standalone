/**
 * Jasper.ai Asset Downloader
 * Downloads all images, SVGs, and SEO assets from jasper.ai
 */

import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const ASSETS = [
  // SEO / Meta
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/681e121b52f97ed0b2098aab_Favicon.png",
    dest: "public/seo/favicon.png",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/681e121f9445a06741087852_Webclip.png",
    dest: "public/seo/webclip.png",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6846454bda26628fcf51d54c_9650916b48ce089735bcc21cc8e43f2f_OpenGraph%20-%20Home.png",
    dest: "public/seo/og-home.png",
  },

  // Trust badge
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6822880ad0979f638d9ae2e9_trust.svg",
    dest: "public/images/trust.svg",
  },

  // Nav dropdown images
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/69a9c7e65810eadefa81494f_233fc11d48858aeb5d62081b163af549_Nav%20-%20Agents.avif",
    dest: "public/images/nav-agents.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/69a9c7e5282c836dda2f0366_6eb903f1a850d6de5e588930419b8728_Nav%20-%20Pipelines.avif",
    dest: "public/images/nav-pipelines.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/69a9c7e547c39b8a59297383_Nav%20-%20IQ.avif",
    dest: "public/images/nav-iq.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68feca0c58458969f985ee29_SEO%20Nav%20Card.avif",
    dest: "public/images/nav-seo.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/696a7ac24006d68be7772ab9_Personalization%20Nav.avif",
    dest: "public/images/nav-personalization.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6995d1c8cb18d907d7bfdebf_Campaigns%20Nav.avif",
    dest: "public/images/nav-campaigns.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/697923683667ce77dd699762_Nav.avif",
    dest: "public/images/nav-resources.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/69a9c8d4239a27cff91eae55_Nav%20-%20Company.avif",
    dest: "public/images/nav-company.avif",
  },

  // Trust logos (marquee)
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460cc6a0ae3989f8d949d6_jasp-wayfair.webp",
    dest: "public/images/logos/wayfair.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460bf5f949f29f8ff03aea_jasp-boeing.webp",
    dest: "public/images/logos/boeing.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460ba7a043f054322d9dd0_jasp-alliantgroup.webp",
    dest: "public/images/logos/alliantgroup.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c48cea2f9d4e2f84741_jasp-cushman.webp",
    dest: "public/images/logos/cushman.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c423451f1a15199e5cc_jasp-cox.webp",
    dest: "public/images/logos/cox.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460be37fd6c5716d4fb77e_jasp-anthropologie.webp",
    dest: "public/images/logos/anthropologie.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460ca2dedb8dc8d60cba47_jasp-morningstar.webp",
    dest: "public/images/logos/morningstar.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c51235cd7e85b051e6f_jasp-harpercollins.webp",
    dest: "public/images/logos/harpercollins.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460cadab2ca7c6863ceba1_jasp-prudential.webp",
    dest: "public/images/logos/prudential.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460ba168dfd6d44e22c13a_jasp-AAA.webp",
    dest: "public/images/logos/aaa.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c3407474e37968671bf_jasp-Bona.webp",
    dest: "public/images/logos/bona.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c398cbb586a8986ada1_jasp-cognizant.webp",
    dest: "public/images/logos/cognizant.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c57c88f5cd474c960be_jasp-hitachi.webp",
    dest: "public/images/logos/hitachi.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c72f894276e5e982f85_jasp-iheartmedia.webp",
    dest: "public/images/logos/iheartmedia.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c7d8cbb586a8986c009_jasp-kelly.webp",
    dest: "public/images/logos/kelly.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c85d3dfc44d8aa8de5f_jasp-LOREAL.webp",
    dest: "public/images/logos/loreal.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c9adedb8dc8d60cb7df_jasp-MARS.webp",
    dest: "public/images/logos/mars.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460ca8790f10b57c708fd2_jasp-noom.webp",
    dest: "public/images/logos/noom.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460cb3392553aefba24cf6_jasp-sanoflif.webp",
    dest: "public/images/logos/sanofi.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460cbd39ead81d4fcf246c_jasp-supercell.webp",
    dest: "public/images/logos/supercell.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460bd83a62db625d5530bd_jasp-accenture.webp",
    dest: "public/images/logos/accenture.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807f44ec8a964d38a705332/68460c68214ed46f96536306_jasp-HH.webp",
    dest: "public/images/logos/hh.webp",
  },

  // Platform cards
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6848e8dc10f11b5746674727_Home%20-%20Canvas%20(Plain).avif",
    dest: "public/images/platform-canvas.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6848e8ddd6e29f3f2025f351_baf1294ceb7fbd02808730f2f5797132_Home%20-%20Agents%20%28Plain%29.avif",
    dest: "public/images/platform-agents.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6848e8ddd9afd0d6179b153b_Home%20-%20BV%20(Plain).avif",
    dest: "public/images/platform-bv.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68ffd92aecbbc48e5079583c_23a29399009b5541353368a2c1f38cd1_Grid%20Illo.avif",
    dest: "public/images/platform-grid.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/6848e8dc0a03200be6be26bb_2536b21fbce524c4f1d5c1156b34f48b_Home%20-%20CS%20%28Plain%29.avif",
    dest: "public/images/platform-cs.avif",
  },

  // Solutions person photos
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434d12a3f1f3e0e25447f7_performance-person.webp",
    dest: "public/images/person-performance.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434d12505fd697ff877202_product-person.webp",
    dest: "public/images/person-product.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434d125c999cb442ca084f_brand-person.webp",
    dest: "public/images/person-brand.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434d120abbf4f11228ce05_content-person.webp",
    dest: "public/images/person-content.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434d12053354f1598424ce_digital-person.webp",
    dest: "public/images/person-digital.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68455de88a938ca45063ba21_field-marketer.webp",
    dest: "public/images/person-field.webp",
  },

  // Cursor images
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434bb4ca21a22439da0197_performance%20-cursor.webp",
    dest: "public/images/cursor-performance.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434bb4b39b713a255f58ab_product-cursor.webp",
    dest: "public/images/cursor-product.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434bb470996bbb03440a26_brand-cursor.webp",
    dest: "public/images/cursor-brand.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434bb4314914781dd144d8_content%20-cursor.webp",
    dest: "public/images/cursor-content.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68455f5326534506568f7776_pr-coms-cursor.webp",
    dest: "public/images/cursor-pr.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/684564d2444b9d1605ba54ba_6d39bebaeb605433d98da9fa2b38f8fc_field-cursor.webp",
    dest: "public/images/cursor-field.webp",
  },

  // Customer stories logos (SVGs)
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30ee3bba5948be8367_2d549165fe4b43347afc07dff02f9ba3_Stories%20Logo%20-%20Cushman.svg",
    dest: "public/images/story-cushman.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30e8251447fe0c87f0_708a1d462a2988199822e30817c9baa3_Stories%20Logo%20-%20Opella.svg",
    dest: "public/images/story-opella.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30ee4940f4cf5f84b0_b26609be72643f9cce0d5a57530f5c51_Stories%20Logo%20-%20PGIM.svg",
    dest: "public/images/story-pgim.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30690aaf4ef0d61f45_0d8b9599f905bb1bdf5103f40746e148_Stories%20Logo%20-%20EPAM.svg",
    dest: "public/images/story-epam.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30d01d8650b4b92d30_f7f189f737a49eb424391128b123192b_Stories%20Logo%20-%20Anthropologie.svg",
    dest: "public/images/story-anthropologie.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30357cc47cb090cbfa_15550a62b2d8c2da6699e58be3269970_Stories%20Logo%20-%20Adidas.svg",
    dest: "public/images/story-adidas.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30bcb16d000ca9f73d_7f88cea7c36417b5414262de39afd726_Stories%20Logo%20-%20Avery%20Dennison.svg",
    dest: "public/images/story-avery.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c30496f684d15abcbc9_16ae9a57f52c6c42eda80a0c9357e373_Stories%20Logo%20-%20Ulta.svg",
    dest: "public/images/story-ulta.svg",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68434c301f414a2ea030e968_a6c1b90a41e5fcf3f6116b06436efadb_Stories%20Logo%20-%20ServiceTitan.svg",
    dest: "public/images/story-servicetitan.svg",
  },

  // Testimonial person photos
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68474968a2d2ab267d560e7e_Peter%20So.avif",
    dest: "public/images/testimonial-peter-so.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/684748286f2b284abb7b9dc2_elaina%20shekhter%20EPAM.avif",
    dest: "public/images/testimonial-elaina.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68474778d698bc1407d024b2_Bryan%20Olshock.avif",
    dest: "public/images/testimonial-bryan.avif",
  },

  // Resources section images
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8d373d954728bbf48_Jasper%20Blog.avif",
    dest: "public/images/resources-blog.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8e60beed1c70d2fa6_Foundations.avif",
    dest: "public/images/resources-foundations.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d872cf04c9de6140d8_Customer%20Stories.avif",
    dest: "public/images/resources-stories.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d86ed7a71438c9e2e3_Get%20Support.avif",
    dest: "public/images/resources-support.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d7cdf2fd1ec2a2b8a3_Community.avif",
    dest: "public/images/resources-community.avif",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8f99a1440aa062825_Knowledge%20Center.avif",
    dest: "public/images/resources-knowledge.avif",
  },

  // Footer textures
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/682df495036085a82bc6ae35_paper-texture.webp",
    dest: "public/images/paper-texture.webp",
  },
  {
    url: "https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/682df4e3983d64a279638ad3_footer-texture.png",
    dest: "public/images/footer-texture.png",
  },
];

// Ensure directories exist
const dirs = new Set(
  ASSETS.map((a) => join(ROOT, dirname(a.dest)))
);
for (const dir of dirs) {
  mkdirSync(dir, { recursive: true });
}

async function downloadFile(url, destPath) {
  const fullDest = join(ROOT, destPath);
  if (existsSync(fullDest)) {
    console.log(`  SKIP (exists): ${destPath}`);
    return true;
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
        Referer: "https://www.jasper.ai/",
      },
    });

    if (!response.ok) {
      console.error(`  FAIL (${response.status}): ${destPath}`);
      return false;
    }

    const buffer = await response.arrayBuffer();
    writeFileSync(fullDest, Buffer.from(buffer));
    console.log(`  OK: ${destPath}`);
    return true;
  } catch (err) {
    console.error(`  ERROR: ${destPath} — ${err.message}`);
    return false;
  }
}

// Download in batches of 4
async function downloadAll() {
  console.log(`Downloading ${ASSETS.length} assets...\n`);
  let ok = 0;
  let fail = 0;

  for (let i = 0; i < ASSETS.length; i += 4) {
    const batch = ASSETS.slice(i, i + 4);
    const results = await Promise.all(
      batch.map((a) => downloadFile(a.url, a.dest))
    );
    ok += results.filter(Boolean).length;
    fail += results.filter((r) => !r).length;
  }

  console.log(`\nDone! ${ok} succeeded, ${fail} failed.`);
}

downloadAll();
