import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "high-pressure-chemical-wash",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Why a proper pressure flush fixes a leaking air-cond — and when it does not",
    ms: "Kenapa kumbahan tekanan yang betul menyelesaikan aircond yang menitis — dan bila ia tidak",
    zh: "为什么正规的压力冲洗能治好漏水的冷气 —— 以及什么时候治不好",
  },
  excerpt: {
    en: "Most dripping units are not broken. They are draining badly. Here is what the flush actually clears, and the four causes it cannot fix.",
    ms: "Kebanyakan unit yang menitis tidak rosak. Ia mengalir dengan buruk. Ini apa yang kumbahan itu sebenarnya buang, dan empat punca yang ia tidak dapat baiki.",
    zh: "多数滴水的机器没有坏，只是排不好。这是冲洗真正清掉的东西，以及它修不好的四个原因。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/high-pressure-chemical-wash.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician flushing an air-cond drain line with a pressure pump while cleaning solution foams on the coil",
      ms: "Juruteknik mengumbah saluran saliran aircond dengan pam tekanan sementara larutan cucian berbuih pada gegelung",
      zh: "技师用压力泵冲洗冷气排水管，同时盘管上是起泡的清洗液",
    },
  },
  body: {
    en: [
      {
        heading: "What actually makes water come out of a wall unit",
        paragraphs: [
          "Condensate collects in a shallow pan under the coil and drains by gravity through a small pipe. When that pipe narrows — slime, dust, biofilm — the pan fills faster than it empties, until it overflows and water comes out of the casing.",
          "In that situation nothing is broken. The machine is working exactly as designed and the drain is not. A pressure flush and a proper pan clean restores the whole thing in one visit.",
        ],
      },
      {
        heading: "What a pressure flush does that a bottle of water does not",
        paragraphs: [
          "Pouring water down the end of the drain tests whether it flows; it does not remove the biofilm lining the pipe. A pump delivers a volume of water at enough pressure to push the slime out of the tube rather than around it.",
          "Done properly, the flush is followed by a pan clean — because the pan is where the biofilm grew in the first place — and by a test where the technician pours water into the pan and watches it leave at the discharge point, not at the indoor unit.",
        ],
      },
      {
        heading: "The coil matters too, and that is where pressure gets risky",
        paragraphs: [
          "A blocked coil causes a different leak: the coil ices, the ice melts, and the meltwater overwhelms the pan. Cleaning the coil restores normal condensate flow and stops the overflow.",
          "But the coil's fins are thin aluminium, and a high-pressure jet can flatten them permanently. The correct order is chemical first, then a gentle flush — attacking the material that holds the dust, not the metal it sits on.",
        ],
      },
      {
        heading: "Four leaks a wash cannot fix",
        paragraphs: [
          "A cracked or corroded drain pan. The water appears after a wash because the wash was thorough enough to show the crack.",
          "A unit that is not level, so water collects at one corner instead of the outlet.",
          "A drain pipe with a low point or an upward section, where water sits and slime regenerates within weeks.",
          "Ice from low refrigerant. If the coil ices because the system is short of gas, drying the drain will not stop the meltwater — the leak is really a refrigerant problem.",
        ],
      },
      {
        heading: "The signs you are about to get a repeat visit",
        paragraphs: [
          "Water starts dripping again within two weeks of a wash. That means the cause was not addressed — a low point in the pipe, a pan that should be replaced, a unit that needs levelling, or a coil still icing.",
          "A technician who tests the drain with actual water before leaving, and shows you the flow at the outside end, is a technician who has removed the cause rather than the symptom.",
        ],
      },
      {
        heading: "What to ask for",
        paragraphs: [
          "Ask for the drain to be flushed under pressure, the pan to be cleaned, and the flow tested at the discharge. Ask whether the coil was chemically washed or just hosed, and whether the unit is level.",
          "If the drip returns, the same technician should come back inside the service warranty. That is the test of whether the first visit was done properly.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang sebenarnya menyebabkan air keluar dari unit dinding",
        paragraphs: [
          "Kondensat terkumpul dalam dulang cetek di bawah gegelung dan mengalir secara graviti melalui paip kecil. Apabila paip itu menyempit — lendir, habuk, biofilm — dulang penuh lebih cepat daripada ia kosong, sehingga melimpah dan air keluar dari selongsong.",
          "Dalam keadaan itu tiada apa yang rosak. Mesin berfungsi tepat seperti direka dan salirannya yang tidak. Kumbahan tekanan dan cucian dulang yang betul memulihkan keseluruhannya dalam satu lawatan.",
        ],
      },
      {
        heading: "Apa yang kumbahan tekanan buat dan sebotol air tidak",
        paragraphs: [
          "Menuang air ke hujung saliran menguji sama ada ia mengalir; ia tidak membuang biofilm yang melapisi paip. Pam menyampaikan isipadu air pada tekanan yang cukup untuk menolak lendir keluar dari tiub, bukan mengelilinginya.",
          "Dibuat dengan betul, kumbahan diikuti cucian dulang — kerana dulang ialah tempat biofilm itu mula-mula tumbuh — dan ujian di mana juruteknik menuang air ke dalam dulang dan melihatnya keluar di titik pelepasan, bukan di unit dalaman.",
        ],
      },
      {
        heading: "Gegelung juga penting, dan di situlah tekanan menjadi berisiko",
        paragraphs: [
          "Gegelung tersumbat menyebabkan kebocoran berbeza: gegelung berais, ais mencair, dan air lebur membanjiri dulang. Mencuci gegelung memulihkan aliran kondensat normal dan menghentikan limpahan.",
          "Tetapi sirip gegelung ialah aluminium nipis, dan jet tekanan tinggi boleh memipihkannya secara kekal. Urutan yang betul ialah kimia dahulu, kemudian bilasan lembut — menyerang bahan yang menahan habuk, bukan logam yang menanggungnya.",
        ],
      },
      {
        heading: "Empat kebocoran yang cucian tidak dapat baiki",
        paragraphs: [
          "Dulang takungan yang retak atau berkarat. Air muncul selepas cucian kerana cucian itu cukup teliti untuk mendedahkan keretakan.",
          "Unit yang tidak rata, jadi air berkumpul di satu sudut dan bukan di alur keluar.",
          "Paip saliran dengan titik rendah atau bahagian menaik, di mana air bertakung dan lendir tumbuh semula dalam beberapa minggu.",
          "Ais daripada refrigeran rendah. Jika gegelung berais kerana sistem kurang gas, mengeringkan saliran tidak akan menghentikan air lebur — kebocoran itu sebenarnya masalah refrigeran.",
        ],
      },
      {
        heading: "Tanda anda akan mendapat lawatan berulang",
        paragraphs: [
          "Air mula menitis semula dalam dua minggu selepas cucian. Itu bermakna puncanya tidak ditangani — titik rendah dalam paip, dulang yang patut diganti, unit yang perlu diratakan, atau gegelung yang masih berais.",
          "Juruteknik yang menguji saliran dengan air sebenar sebelum beredar, dan menunjukkan alirannya di hujung luar, ialah juruteknik yang membuang punca, bukan gejala.",
        ],
      },
      {
        heading: "Apa yang perlu diminta",
        paragraphs: [
          "Minta saliran dikumbah di bawah tekanan, dulang dicuci, dan aliran diuji di titik pelepasan. Tanya sama ada gegelung dicuci kimia atau hanya disiram, dan sama ada unit rata.",
          "Jika titisan kembali, juruteknik yang sama patut kembali dalam jaminan servis. Itulah ujian sama ada lawatan pertama dibuat dengan betul.",
        ],
      },
    ],
    zh: [
      {
        heading: "到底是什么让壁挂机出水",
        paragraphs: [
          "冷凝水积在盘管下面那个浅水盘里，靠重力从小管排走。管子一窄 —— 黏液、灰、生物膜 —— 水盘进得比出得快，溢出来就从机壳往下滴。",
          "这种情况里，什么都没有坏。机器完全照设计在工作，是排水没有。一次压力冲洗加把水盘洗干净，一趟就全解决。",
        ],
      },
      {
        heading: "压力冲洗做了「一瓶水」做不到的事",
        paragraphs: [
          "从管尾倒水，只测得出它通不通；它除不掉管壁上那层生物膜。泵给的是足够压力的水量，把黏液从管子里整段推出去，而不是绕着它走。",
          "做得对的话，冲完还要洗水盘 —— 生物膜本来就从那里长起来 —— 然后做一次实测：师傅往水盘里倒水，看它从外面的出口流出来，而不是从室内机流出来。",
        ],
      },
      {
        heading: "盘管也要管，而压力在那里才危险",
        paragraphs: [
          "盘管堵了带来的是另一种「漏」：盘管结霜、霜化水、化出来的水把水盘淹了。把盘管洗通，冷凝水就恢复正常，溢水也就停了。",
          "但铝片很薄，高压水柱能把它永久压扁。正确的顺序是先化学、后轻冲 —— 打掉糊住它的那层东西，不是打它的金属。",
        ],
      },
      {
        heading: "清洗治不好的四种漏",
        paragraphs: [
          "水盘裂了或锈穿了。水在洗完之后才出现，正因为那次洗得够彻底，把裂痕显出来了。",
          "机器没装平，水积在一个角，而不是流向出口。",
          "排水管有低点或往上走的一段 —— 水停在那里，几周内黏液又长回来。",
          "冷媒不足造成的结霜。如果是缺气导致盘管结霜，把排水弄干也拦不住化霜水 —— 那个「漏」其实是冷媒问题。",
        ],
      },
      {
        heading: "要「再来一次」的信号",
        paragraphs: [
          "洗完两周内又开始滴。那代表原因没处理：管里有低点、水盘该换、机器要调平，或者盘管还在结霜。",
          "离开前真的倒水试过、并且让您看外面出口在流的技师，是拆掉了原因，不是拆掉了症状。",
        ],
      },
      {
        heading: "该要求什么",
        paragraphs: [
          "要求：排水加压冲洗、水盘清洗、在出口处实测流量。再问一句：盘管是化学洗的还是只冲了水？机器平不平？",
          "如果又滴了，同一位技师应该在保养保固期内回来。这也是检验第一次有没有做对的办法。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "repair"],
    problems: ["waterLeaking", "freezing"],
  },
};

export default post;
