"use client";

import * as React from "react";
import { ArrowRight, ShieldAlert, Wrench } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { toolUi } from "@/lib/tools/i18n";
import { ResultHero, ToolActions, ToolCard } from "@/components/tools/parts";

/**
 * Symptom → two follow-up questions → causes, safe checks and the right next
 * step.
 *
 * Safety rules baked into the data: nothing here asks anyone to open a panel,
 * touch wiring or handle refrigerant. Anything involving burning, sparks,
 * repeated tripping or water near electrics is scored 2, which returns the
 * "stop using it and call" answer rather than a DIY step.
 */

type Urgency = 0 | 1 | 2;

interface Option {
  value: string;
  label: string;
  cause: string;
  score: Urgency;
}

interface Question {
  id: string;
  label: string;
  options: Option[];
}

interface Symptom {
  key: string;
  label: string;
  questions: Question[];
  checks: string[];
}

const data: Record<Locale, { questions: string; checks: string; causes: string; actions: string[]; symptoms: Symptom[] }> = {
  en: {
    questions: "Two quick questions",
    checks: "Safe things you can check yourself",
    causes: "What it usually means",
    actions: [
      "Nothing urgent. Keep an eye on it and book a normal service when it suits you.",
      "Book a visit. The unit will keep running, but this gets worse and more expensive the longer it is left.",
      "Stop using the unit and switch it off at the breaker. Call a technician before running it again.",
    ],
    symptoms: [
      {
        key: "not-cooling",
        label: "Not cooling",
        questions: [
          {
            id: "airflow",
            label: "Is the indoor unit blowing air?",
            options: [
              { value: "strong", label: "Yes, normal airflow", cause: "Cooling fault rather than an airflow one — gas charge, coil or compressor", score: 1 },
              { value: "weak", label: "Yes, but weak", cause: "Restricted airflow — blocked filter or dirty coil", score: 1 },
              { value: "none", label: "Almost no air", cause: "Blower or fan fault", score: 1 },
            ],
          },
          {
            id: "outdoor",
            label: "Is the outdoor unit running?",
            options: [
              { value: "yes", label: "Yes, the fan is turning", cause: "System running but not transferring heat well", score: 1 },
              { value: "no", label: "No, it is silent", cause: "Outdoor unit not starting — power, capacitor or compressor", score: 1 },
              { value: "unsure", label: "Not sure", cause: "Needs a pressure and current test to tell", score: 1 },
            ],
          },
        ],
        checks: [
          "Wash the filter and let it dry fully before refitting.",
          "Check the remote is set to Cool (not Fan or Dry) and 24 °C or lower.",
          "Look at the outdoor unit: is the fan turning and is the coil clear of leaves?",
        ],
      },
      {
        key: "leaking",
        label: "Water leaking",
        questions: [
          {
            id: "where",
            label: "Where is the water coming from?",
            options: [
              { value: "indoor", label: "Dripping from the indoor unit", cause: "Blocked drain line or a full drain pan", score: 1 },
              { value: "pipe", label: "Along the wall or pipe", cause: "Condensation on an uninsulated pipe", score: 1 },
              { value: "outdoor", label: "Dripping at the outdoor unit", cause: "Normal drainage, unless it is continuous", score: 0 },
            ],
          },
          {
            id: "when",
            label: "When does it happen?",
            options: [
              { value: "long", label: "After a few hours of use", cause: "Slow drain blockage building up", score: 1 },
              { value: "always", label: "Constantly, even when off", cause: "Pipe insulation or a leaking joint", score: 1 },
              { value: "rain", label: "Only when it rains", cause: "External water rather than the air-cond", score: 0 },
            ],
          },
        ],
        checks: [
          "Find the drain outlet outside and confirm water can flow out of it.",
          "If water is anywhere near a socket or switch, switch off at the breaker and call.",
          "Do not tape over the drip — it hides the blockage instead of clearing it.",
        ],
      },
      {
        key: "not-starting",
        label: "Not turning on",
        questions: [
          {
            id: "lights",
            label: "Are any lights showing on the indoor unit?",
            options: [
              { value: "none", label: "No lights at all", cause: "No power reaching the unit", score: 1 },
              { value: "blink", label: "Lights blinking", cause: "Error code — the unit is protecting itself", score: 1 },
              { value: "on", label: "Lights on, nothing happens", cause: "Control or fan fault", score: 1 },
            ],
          },
          {
            id: "remote",
            label: "Does the remote control work?",
            options: [
              { value: "yes", label: "Yes, I can change settings", cause: "The remote is fine; the fault is in the unit", score: 1 },
              { value: "no", label: "No lights on the remote", cause: "Remote batteries, or a faulty remote", score: 0 },
              { value: "unsure", label: "Not sure", cause: "Test with a phone camera to see the infrared", score: 0 },
            ],
          },
        ],
        checks: [
          "Check the breaker for the air-cond circuit — if it trips again immediately, stop and call.",
          "Replace the remote batteries and try the wall switch.",
          "Point the remote at a phone camera: a purple flash means the remote is transmitting.",
        ],
      },
      {
        key: "noisy",
        label: "Unusual noise",
        questions: [
          {
            id: "kind",
            label: "What does it sound like?",
            options: [
              { value: "rattle", label: "Rattling or vibrating", cause: "Loose panel, cover or bracket", score: 1 },
              { value: "squeal", label: "Squealing or grinding", cause: "Fan bearing or blower wheel wear", score: 1 },
              { value: "click", label: "Clicking on and off", cause: "Relay, capacitor or control board", score: 1 },
            ],
          },
          {
            id: "when",
            label: "When does it happen?",
            options: [
              { value: "start", label: "Only when starting", cause: "Start-up load on an ageing part", score: 1 },
              { value: "constant", label: "All the time", cause: "Mechanical wear — better found early", score: 1 },
              { value: "cooling", label: "Only while cooling", cause: "Refrigerant or compressor noise", score: 1 },
            ],
          },
        ],
        checks: [
          "Press gently on the front cover — if the rattle stops, the clips need tightening.",
          "Check that nothing is resting on the outdoor unit or its pipes.",
          "Note whether the noise began after a service, a storm or a move.",
        ],
      },
      {
        key: "smell",
        label: "Bad smell",
        questions: [
          {
            id: "kind",
            label: "What does it smell like?",
            options: [
              { value: "musty", label: "Damp or musty", cause: "Mould on the coil and in the drain pan", score: 1 },
              { value: "chemical", label: "Chemical or sweet", cause: "Possible refrigerant leak — ventilate and call", score: 2 },
              { value: "burning", label: "Burning or hot plastic", cause: "Electrical fault — stop using immediately", score: 2 },
            ],
          },
          {
            id: "when",
            label: "When is it strongest?",
            options: [
              { value: "start", label: "In the first minutes", cause: "Moisture and mould sitting in the unit", score: 1 },
              { value: "always", label: "The whole time it runs", cause: "Contaminated coil, drain or ductwork", score: 1 },
              { value: "rain", label: "After rain", cause: "Humidity entering the room, not the unit", score: 0 },
            ],
          },
        ],
        checks: [
          "If it smells like burning: switch off at the breaker and do not use it.",
          "If it smells chemical: open windows, leave the room and call — do not switch anything else on.",
          "Run the fan for 15 minutes after cooling to dry the coil; that alone stops most musty smells returning.",
        ],
      },
      {
        key: "weak-airflow",
        label: "Weak airflow",
        questions: [
          {
            id: "filter",
            label: "When was the filter last cleaned?",
            options: [
              { value: "month", label: "Within the last month", cause: "Not the filter — look at the coil and blower", score: 1 },
              { value: "old", label: "More than three months ago", cause: "Blocked filter reducing airflow", score: 0 },
              { value: "never", label: "Never or cannot remember", cause: "Blocked filter and probably a fouled coil", score: 1 },
            ],
          },
          {
            id: "coil",
            label: "Can you see the indoor coil behind the filter?",
            options: [
              { value: "clean", label: "It looks clean", cause: "Airflow restriction elsewhere in the system", score: 1 },
              { value: "dirty", label: "It is coated or grey", cause: "Fouled coil — needs a chemical wash", score: 1 },
              { value: "cant", label: "Cannot see it", cause: "Needs a technician to open and inspect", score: 1 },
            ],
          },
        ],
        checks: [
          "Wash the filter under running water and dry it completely.",
          "Set the fan to High and see whether the airflow changes.",
          "Check that furniture or curtains are not blocking the return air.",
        ],
      },
      {
        key: "ice",
        label: "Ice forming",
        questions: [
          {
            id: "where",
            label: "Where is the ice?",
            options: [
              { value: "indoor", label: "On the indoor coil or front", cause: "Low refrigerant or restricted airflow", score: 2 },
              { value: "pipes", label: "On the outdoor pipes", cause: "Low charge or a restriction in the pipework", score: 2 },
              { value: "both", label: "Both indoor and outdoor", cause: "System fault — stop using it", score: 2 },
            ],
          },
          {
            id: "howlong",
            label: "How long has it been running?",
            options: [
              { value: "hours", label: "A few hours", cause: "Early icing — catch it now", score: 1 },
              { value: "days", label: "Days of short cycling", cause: "Ice has been building for a while", score: 2 },
              { value: "unsure", label: "Not sure", cause: "Needs a pressure test", score: 2 },
            ],
          },
        ],
        checks: [
          "Switch the unit off and let the ice melt fully before testing it again.",
          "Do not chip the ice off — the coil is fragile and easily punctured.",
          "If the ice returns within an hour, stop and book a technician.",
        ],
      },
      {
        key: "remote",
        label: "Remote not working",
        questions: [
          {
            id: "lights",
            label: "Do the remote's buttons light up or beep?",
            options: [
              { value: "yes", label: "Yes", cause: "Remote is alive — the receiver in the unit may be faulty", score: 1 },
              { value: "no", label: "No, the screen stays blank", cause: "Batteries or a failed remote", score: 0 },
              { value: "dim", label: "The screen is dim", cause: "Batteries going flat", score: 0 },
            ],
          },
          {
            id: "other",
            label: "Does the wall switch turn the unit on?",
            options: [
              { value: "yes", label: "Yes, it runs from the switch", cause: "The unit is fine; the remote or receiver is the problem", score: 1 },
              { value: "no", label: "No, nothing happens", cause: "Power or control-board fault in the unit", score: 1 },
              { value: "noswitch", label: "There is no wall switch", cause: "Test the remote with a phone camera", score: 0 },
            ],
          },
        ],
        checks: [
          "Fit fresh batteries, checking the polarity.",
          "Point the remote at a phone camera — a purple flash means it is sending.",
          "Check the remote is not locked; most have a reset pinhole under the cover.",
        ],
      },
    ],
  },
  ms: {
    questions: "Dua soalan pantas",
    checks: "Perkara selamat yang boleh anda semak sendiri",
    causes: "Maksudnya biasanya",
    actions: [
      "Tiada yang mendesak. Pantau dan tempah servis biasa bila sesuai.",
      "Tempah lawatan. Unit masih berfungsi, tetapi keadaan akan makin teruk dan makin mahal jika dibiarkan.",
      "Hentikan penggunaan dan matikan pada pemutus litar. Hubungi juruteknik sebelum menghidupkannya lagi.",
    ],
    symptoms: [
      {
        key: "not-cooling",
        label: "Tidak sejuk",
        questions: [
          {
            id: "airflow",
            label: "Adakah unit dalaman menghembus udara?",
            options: [
              { value: "strong", label: "Ya, aliran normal", cause: "Masalah penyejukan, bukan aliran — cas gas, gegelung atau pemampat", score: 1 },
              { value: "weak", label: "Ya, tetapi lemah", cause: "Aliran terhad — penapis tersumbat atau gegelung kotor", score: 1 },
              { value: "none", label: "Hampir tiada udara", cause: "Kerosakan blower atau kipas", score: 1 },
            ],
          },
          {
            id: "outdoor",
            label: "Adakah unit luaran beroperasi?",
            options: [
              { value: "yes", label: "Ya, kipas berpusing", cause: "Sistem berjalan tetapi pemindahan haba lemah", score: 1 },
              { value: "no", label: "Tidak, senyap", cause: "Unit luaran tidak bermula — kuasa, kapasitor atau pemampat", score: 1 },
              { value: "unsure", label: "Tidak pasti", cause: "Perlu ujian tekanan dan arus", score: 1 },
            ],
          },
        ],
        checks: [
          "Cuci penapis dan biarkan kering sepenuhnya sebelum dipasang semula.",
          "Pastikan remote pada mod Cool (bukan Fan atau Dry) dan 24 °C atau lebih rendah.",
          "Periksa unit luaran: kipas berpusing dan gegelung bebas daripada daun?",
        ],
      },
      {
        key: "leaking",
        label: "Air bocor",
        questions: [
          {
            id: "where",
            label: "Dari mana air itu datang?",
            options: [
              { value: "indoor", label: "Menitis dari unit dalaman", cause: "Saliran tersumbat atau dulang penuh", score: 1 },
              { value: "pipe", label: "Sepanjang dinding atau paip", cause: "Kondensasi pada paip tanpa penebat", score: 1 },
              { value: "outdoor", label: "Menitis di unit luaran", cause: "Saliran normal, kecuali berterusan", score: 0 },
            ],
          },
          {
            id: "when",
            label: "Bila ia berlaku?",
            options: [
              { value: "long", label: "Selepas beberapa jam digunakan", cause: "Sumbatan saliran perlahan terbentuk", score: 1 },
              { value: "always", label: "Berterusan, walaupun dimatikan", cause: "Penebat paip atau sambungan bocor", score: 1 },
              { value: "rain", label: "Hanya ketika hujan", cause: "Air luaran, bukan aircond", score: 0 },
            ],
          },
        ],
        checks: [
          "Cari saliran keluar di luar dan pastikan air boleh mengalir keluar.",
          "Jika air berhampiran soket atau suis, matikan pemutus litar dan hubungi kami.",
          "Jangan tampal titik titisan — ia menyembunyikan sumbatan, bukan menyelesaikannya.",
        ],
      },
      {
        key: "not-starting",
        label: "Tidak mahu hidup",
        questions: [
          {
            id: "lights",
            label: "Ada lampu menyala pada unit dalaman?",
            options: [
              { value: "none", label: "Tiada lampu", cause: "Tiada kuasa sampai ke unit", score: 1 },
              { value: "blink", label: "Lampu berkelip", cause: "Kod ralat — unit melindungi dirinya", score: 1 },
              { value: "on", label: "Lampu menyala, tiada tindak balas", cause: "Kerosakan kawalan atau kipas", score: 1 },
            ],
          },
          {
            id: "remote",
            label: "Adakah remote berfungsi?",
            options: [
              { value: "yes", label: "Ya, tetapan boleh diubah", cause: "Remote baik; masalah pada unit", score: 1 },
              { value: "no", label: "Tiada cahaya pada remote", cause: "Bateri remote atau remote rosak", score: 0 },
              { value: "unsure", label: "Tidak pasti", cause: "Uji dengan kamera telefon untuk melihat inframerah", score: 0 },
            ],
          },
        ],
        checks: [
          "Periksa pemutus litar litar aircond — jika terus trip, berhenti dan hubungi kami.",
          "Tukar bateri remote dan cuba suis dinding.",
          "Halakan remote ke kamera telefon: kilauan ungu bermaksud remote menghantar isyarat.",
        ],
      },
      {
        key: "noisy",
        label: "Bunyi luar biasa",
        questions: [
          {
            id: "kind",
            label: "Bunyinya seperti apa?",
            options: [
              { value: "rattle", label: "Berbunyi atau bergetar", cause: "Panel, penutup atau braket longgar", score: 1 },
              { value: "squeal", label: "Menjeri atau mengisar", cause: "Galas kipas atau roda blower haus", score: 1 },
              { value: "click", label: "Berbunyi klik berulang", cause: "Relay, kapasitor atau papan kawalan", score: 1 },
            ],
          },
          {
            id: "when",
            label: "Bila ia berlaku?",
            options: [
              { value: "start", label: "Hanya ketika mula", cause: "Beban permulaan pada komponen tua", score: 1 },
              { value: "constant", label: "Sepanjang masa", cause: "Kehausan mekanikal — lebih baik dikesan awal", score: 1 },
              { value: "cooling", label: "Hanya semasa menyejukkan", cause: "Bunyi refrigeran atau pemampat", score: 1 },
            ],
          },
        ],
        checks: [
          "Tekan perlahan penutup depan — jika bunyi berhenti, klip perlu diketatkan.",
          "Pastikan tiada apa-apa terletak di atas unit luaran atau paipnya.",
          "Catat sama ada bunyi bermula selepas servis, ribut atau perpindahan.",
        ],
      },
      {
        key: "smell",
        label: "Bau tidak menyenangkan",
        questions: [
          {
            id: "kind",
            label: "Baunya seperti apa?",
            options: [
              { value: "musty", label: "Lembap atau hapak", cause: "Kulat pada gegelung dan dulang saliran", score: 1 },
              { value: "chemical", label: "Kimia atau manis", cause: "Kemungkinan kebocoran refrigeran — buka tingkap dan hubungi", score: 2 },
              { value: "burning", label: "Terbakar atau plastik panas", cause: "Kerosakan elektrik — hentikan penggunaan segera", score: 2 },
            ],
          },
          {
            id: "when",
            label: "Bila paling kuat?",
            options: [
              { value: "start", label: "Pada minit pertama", cause: "Kelembapan dan kulat dalam unit", score: 1 },
              { value: "always", label: "Sepanjang masa beroperasi", cause: "Gegelung, saliran atau duct tercemar", score: 1 },
              { value: "rain", label: "Selepas hujan", cause: "Kelembapan masuk ke bilik, bukan unit", score: 0 },
            ],
          },
        ],
        checks: [
          "Jika bau terbakar: matikan pemutus litar dan jangan gunakan.",
          "Jika bau kimia: buka tingkap, keluar dari bilik dan hubungi — jangan hidupkan peralatan lain.",
          "Jalankan kipas 15 minit selepas penyejukan untuk mengeringkan gegelung; itu sahaja menghentikan kebanyakan bau hapak.",
        ],
      },
      {
        key: "weak-airflow",
        label: "Aliran udara lemah",
        questions: [
          {
            id: "filter",
            label: "Bila penapis terakhir dicuci?",
            options: [
              { value: "month", label: "Dalam sebulan lepas", cause: "Bukan penapis — lihat gegelung dan blower", score: 1 },
              { value: "old", label: "Lebih tiga bulan lalu", cause: "Penapis tersumbat mengurangkan aliran", score: 0 },
              { value: "never", label: "Tidak pernah atau tidak ingat", cause: "Penapis tersumbat dan gegelung mungkin kotor", score: 1 },
            ],
          },
          {
            id: "coil",
            label: "Boleh lihat gegelung di belakang penapis?",
            options: [
              { value: "clean", label: "Nampak bersih", cause: "Halangan aliran di tempat lain", score: 1 },
              { value: "dirty", label: "Diselaputi atau kelabu", cause: "Gegelung kotor — perlu cuci kimia", score: 1 },
              { value: "cant", label: "Tidak dapat lihat", cause: "Perlu juruteknik membuka dan memeriksa", score: 1 },
            ],
          },
        ],
        checks: [
          "Cuci penapis di bawah air dan keringkan sepenuhnya.",
          "Tetapkan kipas ke High dan lihat sama ada aliran berubah.",
          "Pastikan perabot atau langsir tidak menghalang aliran masuk udara.",
        ],
      },
      {
        key: "ice",
        label: "Ais terbentuk",
        questions: [
          {
            id: "where",
            label: "Di mana ais itu?",
            options: [
              { value: "indoor", label: "Pada gegelung dalaman", cause: "Refrigeran rendah atau aliran terhad", score: 2 },
              { value: "pipes", label: "Pada paip luaran", cause: "Cas rendah atau sekatan dalam paip", score: 2 },
              { value: "both", label: "Kedua-duanya", cause: "Kerosakan sistem — hentikan penggunaan", score: 2 },
            ],
          },
          {
            id: "howlong",
            label: "Berapa lama ia beroperasi?",
            options: [
              { value: "hours", label: "Beberapa jam", cause: "Ais baru terbentuk — tangani sekarang", score: 1 },
              { value: "days", label: "Beberapa hari", cause: "Ais telah lama terkumpul", score: 2 },
              { value: "unsure", label: "Tidak pasti", cause: "Perlu ujian tekanan", score: 2 },
            ],
          },
        ],
        checks: [
          "Matikan unit dan biarkan ais mencair sepenuhnya sebelum diuji semula.",
          "Jangan cungkil ais — gegelung rapuh dan mudah bocor.",
          "Jika ais kembali dalam sejam, berhenti dan tempah juruteknik.",
        ],
      },
      {
        key: "remote",
        label: "Remote tidak berfungsi",
        questions: [
          {
            id: "lights",
            label: "Butang remote menyala atau berbunyi?",
            options: [
              { value: "yes", label: "Ya", cause: "Remote berfungsi — penerima dalam unit mungkin rosak", score: 1 },
              { value: "no", label: "Tidak, skrin kosong", cause: "Bateri atau remote rosak", score: 0 },
              { value: "dim", label: "Skrin malap", cause: "Bateri hampir habis", score: 0 },
            ],
          },
          {
            id: "other",
            label: "Suis dinding boleh menghidupkan unit?",
            options: [
              { value: "yes", label: "Ya, ia berjalan dari suis", cause: "Unit baik; masalah pada remote atau penerima", score: 1 },
              { value: "no", label: "Tidak, tiada tindak balas", cause: "Kerosakan kuasa atau papan kawalan", score: 1 },
              { value: "noswitch", label: "Tiada suis dinding", cause: "Uji remote dengan kamera telefon", score: 0 },
            ],
          },
        ],
        checks: [
          "Pasang bateri baharu dan pastikan kekutuban betul.",
          "Halakan remote ke kamera telefon — kilauan ungu bermaksud ia menghantar isyarat.",
          "Pastikan remote tidak berkunci; kebanyakannya ada lubang reset di bawah penutup.",
        ],
      },
    ],
  },
  zh: {
    questions: "两个快速问题",
    checks: "您可以自行安全检查的项目",
    causes: "通常意味着什么",
    actions: [
      "不算紧急。持续观察，方便时预约常规保养即可。",
      "建议预约上门。机器还能用，但拖得越久越严重、也越贵。",
      "请立即停止使用并在电箱切断电源，联系技师后再开机。",
    ],
    symptoms: [
      {
        key: "not-cooling",
        label: "不冷",
        questions: [
          {
            id: "airflow",
            label: "室内机有出风吗？",
            options: [
              { value: "strong", label: "有，风量正常", cause: "属于制冷问题而非风量问题 —— 冷媒量、盘管或压缩机", score: 1 },
              { value: "weak", label: "有，但很弱", cause: "风量受阻 —— 滤网堵塞或盘管脏污", score: 1 },
              { value: "none", label: "几乎没有风", cause: "风轮或风扇故障", score: 1 },
            ],
          },
          {
            id: "outdoor",
            label: "室外机有运转吗？",
            options: [
              { value: "yes", label: "有，风扇在转", cause: "系统在运行，但换热效率差", score: 1 },
              { value: "no", label: "没有，完全静止", cause: "室外机不启动 —— 电源、电容或压缩机", score: 1 },
              { value: "unsure", label: "不确定", cause: "需要压力与电流测试才能判断", score: 1 },
            ],
          },
        ],
        checks: [
          "清洗滤网，并完全晾干后再装回。",
          "确认遥控器设为制冷（不是送风或除湿），温度 24 °C 或更低。",
          "查看室外机：风扇是否转动，盘管是否被落叶堵住。",
        ],
      },
      {
        key: "leaking",
        label: "漏水",
        questions: [
          {
            id: "where",
            label: "水从哪里来？",
            options: [
              { value: "indoor", label: "从室内机滴下", cause: "排水管堵塞或接水盘满溢", score: 1 },
              { value: "pipe", label: "沿墙面或管道", cause: "管道保温层不足产生冷凝水", score: 1 },
              { value: "outdoor", label: "室外机滴水", cause: "正常排水（持续不断则另议）", score: 0 },
            ],
          },
          {
            id: "when",
            label: "什么时候发生？",
            options: [
              { value: "long", label: "使用几小时后", cause: "排水逐渐堵塞", score: 1 },
              { value: "always", label: "一直滴，关机也滴", cause: "管路保温或接口问题", score: 1 },
              { value: "rain", label: "只有下雨时", cause: "外来雨水，不是空调", score: 0 },
            ],
          },
        ],
        checks: [
          "找到室外排水口，确认水能顺利流出。",
          "如果水靠近插座或开关，请在电箱断电并联系我们。",
          "不要用胶带封住滴水点 —— 那只是掩盖堵塞。",
        ],
      },
      {
        key: "not-starting",
        label: "无法开机",
        questions: [
          {
            id: "lights",
            label: "室内机有任何灯号吗？",
            options: [
              { value: "none", label: "完全没有灯", cause: "没有电源送到机器", score: 1 },
              { value: "blink", label: "灯在闪", cause: "故障码 —— 机器在自我保护", score: 1 },
              { value: "on", label: "有灯但没反应", cause: "控制或风扇故障", score: 1 },
            ],
          },
          {
            id: "remote",
            label: "遥控器能用吗？",
            options: [
              { value: "yes", label: "能，可以调设定", cause: "遥控器正常，问题在机器本身", score: 1 },
              { value: "no", label: "遥控器没有灯", cause: "电池没电或遥控器损坏", score: 0 },
              { value: "unsure", label: "不确定", cause: "可用手机镜头检查红外线", score: 0 },
            ],
          },
        ],
        checks: [
          "检查空调回路的断路器；若一推就再次跳闸，请停止操作并联系我们。",
          "更换遥控器电池，并试用墙上的开关。",
          "把遥控器对着手机镜头：出现紫色闪光表示有发射信号。",
        ],
      },
      {
        key: "noisy",
        label: "异常噪音",
        questions: [
          {
            id: "kind",
            label: "声音是什么样的？",
            options: [
              { value: "rattle", label: "咔哒或震动", cause: "面板、外壳或挂架松动", score: 1 },
              { value: "squeal", label: "尖叫或摩擦", cause: "风扇轴承或风轮磨损", score: 1 },
              { value: "click", label: "不断咔一声", cause: "继电器、电容或控制板", score: 1 },
            ],
          },
          {
            id: "when",
            label: "什么时候出现？",
            options: [
              { value: "start", label: "只在启动时", cause: "老化部件承受启动负荷", score: 1 },
              { value: "constant", label: "一直都有", cause: "机械磨损 —— 早发现更好", score: 1 },
              { value: "cooling", label: "只在制冷时", cause: "冷媒或压缩机的声音", score: 1 },
            ],
          },
        ],
        checks: [
          "轻压前面板 —— 若声音消失，只是卡扣松了。",
          "确认室外机或其管路上没有放着东西。",
          "回想噪音是否在保养、暴风雨或搬动之后才出现。",
        ],
      },
      {
        key: "smell",
        label: "异味",
        questions: [
          {
            id: "kind",
            label: "味道像什么？",
            options: [
              { value: "musty", label: "潮湿霉味", cause: "盘管与接水盘发霉", score: 1 },
              { value: "chemical", label: "化学味或甜味", cause: "可能冷媒泄漏 —— 请通风并联系我们", score: 2 },
              { value: "burning", label: "烧焦或塑料味", cause: "电气故障 —— 立即停止使用", score: 2 },
            ],
          },
          {
            id: "when",
            label: "什么时候最明显？",
            options: [
              { value: "start", label: "开机头几分钟", cause: "机内积存湿气与霉菌", score: 1 },
              { value: "always", label: "运行全程", cause: "盘管、排水或回风口积灰", score: 1 },
              { value: "rain", label: "下雨之后", cause: "房间湿度上升，不是机器", score: 0 },
            ],
          },
        ],
        checks: [
          "若是烧焦味：在电箱断电，不要继续使用。",
          "若是化学味：开窗、离开房间并联系我们，不要再开其他电器。",
          "制冷结束后开送风 15 分钟吹干盘管，仅此就能避免多数霉味复发。",
        ],
      },
      {
        key: "weak-airflow",
        label: "风量弱",
        questions: [
          {
            id: "filter",
            label: "滤网上次清洗是什么时候？",
            options: [
              { value: "month", label: "一个月内", cause: "不是滤网问题 —— 检查盘管与风轮", score: 1 },
              { value: "old", label: "超过三个月", cause: "滤网堵塞导致风量下降", score: 0 },
              { value: "never", label: "从未清洗或记不清", cause: "滤网堵塞，盘管多半也脏", score: 1 },
            ],
          },
          {
            id: "coil",
            label: "能看到滤网后的盘管吗？",
            options: [
              { value: "clean", label: "看起来干净", cause: "气流在其他位置受阻", score: 1 },
              { value: "dirty", label: "有灰层或发灰", cause: "盘管脏污 —— 需要化学清洗", score: 1 },
              { value: "cant", label: "看不到", cause: "需技师拆开检查", score: 1 },
            ],
          },
        ],
        checks: [
          "用流水清洗滤网并完全晾干。",
          "把风速调到高档，观察风量有没有变化。",
          "确认家具或窗帘没有挡住回风口。",
        ],
      },
      {
        key: "ice",
        label: "结冰",
        questions: [
          {
            id: "where",
            label: "冰在哪里？",
            options: [
              { value: "indoor", label: "室内盘管或出风口", cause: "冷媒不足或气流受阻", score: 2 },
              { value: "pipes", label: "室外管道上", cause: "冷媒不足或管路有阻塞", score: 2 },
              { value: "both", label: "室内外都有", cause: "系统故障 —— 停止使用", score: 2 },
            ],
          },
          {
            id: "howlong",
            label: "已经运行多久？",
            options: [
              { value: "hours", label: "几个小时", cause: "刚开始结冰 —— 现在处理", score: 1 },
              { value: "days", label: "已经好几天", cause: "结冰已累积一段时间", score: 2 },
              { value: "unsure", label: "不确定", cause: "需要压力测试", score: 2 },
            ],
          },
        ],
        checks: [
          "关机，让冰完全融化后再测试。",
          "不要铲冰 —— 盘管很薄，容易被戳穿。",
          "若一小时内再次结冰，请停止使用并预约技师。",
        ],
      },
      {
        key: "remote",
        label: "遥控器失灵",
        questions: [
          {
            id: "lights",
            label: "遥控器按键有亮灯或响声吗？",
            options: [
              { value: "yes", label: "有", cause: "遥控器正常 —— 可能是机器接收器故障", score: 1 },
              { value: "no", label: "没有，屏幕全黑", cause: "电池没电或遥控器损坏", score: 0 },
              { value: "dim", label: "屏幕很暗", cause: "电池快没电", score: 0 },
            ],
          },
          {
            id: "other",
            label: "墙上开关能开机吗？",
            options: [
              { value: "yes", label: "可以，用开关能运行", cause: "机器正常；问题在遥控器或接收器", score: 1 },
              { value: "no", label: "不行，毫无反应", cause: "机器的电源或控制板故障", score: 1 },
              { value: "noswitch", label: "没有墙上开关", cause: "用手机镜头测试遥控器", score: 0 },
            ],
          },
        ],
        checks: [
          "更换新电池，注意正负极方向。",
          "把遥控器对着手机镜头 —— 出现紫色闪光表示正在发射。",
          "确认遥控器没有上锁；多数机型在电池盖下有重置小孔。",
        ],
      },
    ],
  },
};

const initial = { symptom: "not-cooling", answers: {} as Record<string, string> };

export function TroubleshootingAssistant({ locale }: { locale: Locale }) {
  const t = toolUi[locale];
  const d = data[locale];
  const [state, setState] = React.useState(initial);

  const symptom = d.symptoms.find((item) => item.key === state.symptom) ?? d.symptoms[0];
  const answered = symptom.questions.map((question) => {
    const value = state.answers[question.id];
    return question.options.find((option) => option.value === value);
  });
  const complete = answered.every(Boolean);
  const urgency = (Math.max(0, ...answered.filter(Boolean).map((option) => option!.score)) as Urgency);

  const pickSymptom = (key: string) => setState({ symptom: key, answers: {} });
  const answer = (questionId: string, value: string) =>
    setState((prev) => ({ ...prev, answers: { ...prev.answers, [questionId]: value } }));

  const causes = Array.from(new Set(answered.filter(Boolean).map((option) => option!.cause))).slice(0, 3);

  const message = [
    "Hi ALFAZAL AIR CARE, I used the troubleshooting assistant.",
    `Symptom: ${symptom.label}`,
    ...symptom.questions.map((question) => {
      const chosen = question.options.find((option) => option.value === state.answers[question.id]);
      return `${question.label} → ${chosen?.label ?? "-"}`;
    }),
    causes.length ? `Likely: ${causes.join("; ")}` : "",
    "Please advise on a visit.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <fieldset>
          <legend className="text-[13px] font-semibold text-ink-800">
            {locale === "en" ? "What is the problem?" : locale === "ms" ? "Apa masalahnya?" : "问题是什么？"}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {d.symptoms.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => pickSymptom(item.key)}
                aria-pressed={item.key === symptom.key}
                className={
                  item.key === symptom.key
                    ? "rounded-full bg-brand-600 px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-soft"
                    : "rounded-full border border-border bg-white px-3.5 py-2 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:bg-brand-50"
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">{d.questions}</p>
          {symptom.questions.map((question, index) => (
            <div key={question.id} className="flex flex-col gap-1.5">
              <p id={`ts-${question.id}`} className="text-[13px] font-semibold text-ink-800">
                {`${index + 1}. ${question.label}`}
              </p>
              <div role="group" aria-labelledby={`ts-${question.id}`} className="grid gap-2">
                {question.options.map((option) => {
                  const selected = state.answers[question.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => answer(question.id, option.value)}
                      className={
                        selected
                          ? "rounded-xl border border-brand-500 bg-brand-50 px-3.5 py-2.5 text-left text-[13px] font-semibold text-brand-900"
                          : "rounded-xl border border-border bg-white px-3.5 py-2.5 text-left text-[13px] text-ink-700 transition hover:border-brand-200 hover:bg-brand-50/50"
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <ToolActions
          locale={locale}
          onReset={() => setState(initial)}
          message={message}
        />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        {complete ? (
          <>
            <ResultHero
              eyebrow={
                locale === "en"
                  ? "Recommended next step"
                  : locale === "ms"
                    ? "Langkah seterusnya"
                    : "建议的下一步"
              }
              value={
                urgency === 2 ? (
                  <span className="inline-flex items-center gap-2 text-[1.25rem] sm:text-[1.35rem]">
                    <ShieldAlert aria-hidden className="size-5 text-destructive" />
                    {locale === "en" ? "Stop using it" : locale === "ms" ? "Hentikan penggunaan" : "请停止使用"}
                  </span>
                ) : urgency === 1 ? (
                  <span className="inline-flex items-center gap-2 text-[1.25rem] sm:text-[1.35rem]">
                    <Wrench aria-hidden className="size-5 text-brand-700" />
                    {locale === "en" ? "Book a visit" : locale === "ms" ? "Tempah lawatan" : "预约上门"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 text-[1.25rem] sm:text-[1.35rem]">
                    <ArrowRight aria-hidden className="size-5 text-brand-700" />
                    {locale === "en" ? "No rush" : locale === "ms" ? "Tidak mendesak" : "不必紧急"}
                  </span>
                )
              }
              sub={d.actions[urgency]}
            />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">{d.causes}</p>
            <ul className="mt-2 space-y-1.5">
              {causes.map((cause) => (
                <li key={cause} className="text-[12.5px] leading-relaxed text-ink-700">
                  • {cause}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">{d.checks}</p>
            <ul className="mt-2 space-y-1.5">
              {symptom.checks.map((check) => (
                <li key={check} className="text-[12.5px] leading-relaxed text-ink-700">
                  • {check}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] leading-relaxed text-ink-500">{t.estimateOnlyBody}</p>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-center">
            <p className="text-[13px] font-semibold text-ink-700">
              {locale === "en"
                ? "Answer the questions to see the likely cause and the safe next step."
                : locale === "ms"
                  ? "Jawab soalan untuk melihat punca berkemungkinan dan langkah selamat."
                  : "回答上述问题，即可看到可能原因与安全的下一步。"}
            </p>
          </div>
        )}
      </ToolCard>
    </div>
  );
}
