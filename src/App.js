import { useState, useRef, useEffect, useCallback } from "react";

// ── 72 Melakarta Database ─────────────────────────────────────────────────────
const MELAKARTAS = [
  { num:1,  name:"Kanakangi",          swaras:"S R1 G1 M1 P D1 N1", chakra:"Indu",   asc:"S R1 G1 M1 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M1 G1 R1 S", vadi:"M1", samvadi:"S" },
  { num:2,  name:"Ratnangi",           swaras:"S R1 G1 M1 P D1 N2", chakra:"Indu",   asc:"S R1 G1 M1 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M1 G1 R1 S", vadi:"M1", samvadi:"S" },
  { num:3,  name:"Ganamurti",          swaras:"S R1 G1 M1 P D1 N3", chakra:"Indu",   asc:"S R1 G1 M1 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M1 G1 R1 S", vadi:"G1", samvadi:"N3" },
  { num:4,  name:"Vanaspati",          swaras:"S R1 G1 M1 P D2 N2", chakra:"Indu",   asc:"S R1 G1 M1 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M1 G1 R1 S", vadi:"D2", samvadi:"G1" },
  { num:5,  name:"Manavati",           swaras:"S R1 G1 M1 P D2 N3", chakra:"Indu",   asc:"S R1 G1 M1 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M1 G1 R1 S", vadi:"M1", samvadi:"S" },
  { num:6,  name:"Tanarupi",           swaras:"S R1 G1 M1 P D3 N3", chakra:"Indu",   asc:"S R1 G1 M1 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M1 G1 R1 S", vadi:"D3", samvadi:"G1" },
  { num:7,  name:"Senavati",           swaras:"S R1 G2 M1 P D1 N1", chakra:"Netra",  asc:"S R1 G2 M1 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M1 G2 R1 S", vadi:"G2", samvadi:"N1" },
  { num:8,  name:"Hanumatodi",         swaras:"S R1 G2 M1 P D1 N2", chakra:"Netra",  asc:"S R1 G2 M1 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M1 G2 R1 S", vadi:"G2", samvadi:"N2" },
  { num:9,  name:"Dhenuka",            swaras:"S R1 G2 M1 P D1 N3", chakra:"Netra",  asc:"S R1 G2 M1 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M1 G2 R1 S", vadi:"R1", samvadi:"D1" },
  { num:10, name:"Natakapriya",        swaras:"S R1 G2 M1 P D2 N2", chakra:"Netra",  asc:"S R1 G2 M1 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M1 G2 R1 S", vadi:"G2", samvadi:"D2" },
  { num:11, name:"Kokilapriya",        swaras:"S R1 G2 M1 P D2 N3", chakra:"Netra",  asc:"S R1 G2 M1 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M1 G2 R1 S", vadi:"M1", samvadi:"S" },
  { num:12, name:"Rupavati",           swaras:"S R1 G2 M1 P D3 N3", chakra:"Netra",  asc:"S R1 G2 M1 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M1 G2 R1 S", vadi:"G2", samvadi:"N3" },
  { num:13, name:"Gayakapriya",        swaras:"S R1 G3 M1 P D1 N1", chakra:"Agni",   asc:"S R1 G3 M1 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M1 G3 R1 S", vadi:"G3", samvadi:"N1" },
  { num:14, name:"Vakulabharanam",     swaras:"S R1 G3 M1 P D1 N2", chakra:"Agni",   asc:"S R1 G3 M1 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M1 G3 R1 S", vadi:"G3", samvadi:"N2" },
  { num:15, name:"Mayamalavagowla",    swaras:"S R1 G3 M1 P D1 N3", chakra:"Agni",   asc:"S R1 G3 M1 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M1 G3 R1 S", vadi:"R1", samvadi:"D1" },
  { num:16, name:"Chakravakam",        swaras:"S R1 G3 M1 P D2 N2", chakra:"Agni",   asc:"S R1 G3 M1 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M1 G3 R1 S", vadi:"R1", samvadi:"D2" },
  { num:17, name:"Suryakantam",        swaras:"S R1 G3 M1 P D2 N3", chakra:"Agni",   asc:"S R1 G3 M1 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M1 G3 R1 S", vadi:"G3", samvadi:"N3" },
  { num:18, name:"Hatakambari",        swaras:"S R1 G3 M1 P D3 N3", chakra:"Agni",   asc:"S R1 G3 M1 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M1 G3 R1 S", vadi:"G3", samvadi:"D3" },
  { num:19, name:"Jhankaradhwani",     swaras:"S R2 G2 M1 P D1 N1", chakra:"Veda",   asc:"S R2 G2 M1 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M1 G2 R2 S", vadi:"G2", samvadi:"N1" },
  { num:20, name:"Natabhairavi",       swaras:"S R2 G2 M1 P D1 N2", chakra:"Veda",   asc:"S R2 G2 M1 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M1 G2 R2 S", vadi:"M1", samvadi:"S" },
  { num:21, name:"Keeravani",          swaras:"S R2 G2 M1 P D1 N3", chakra:"Veda",   asc:"S R2 G2 M1 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M1 G2 R2 S", vadi:"G2", samvadi:"N3" },
  { num:22, name:"Kharaharapriya",     swaras:"S R2 G2 M1 P D2 N2", chakra:"Veda",   asc:"S R2 G2 M1 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M1 G2 R2 S", vadi:"R2", samvadi:"D2" },
  { num:23, name:"Gourimanohari",      swaras:"S R2 G2 M1 P D2 N3", chakra:"Veda",   asc:"S R2 G2 M1 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M1 G2 R2 S", vadi:"G2", samvadi:"N3" },
  { num:24, name:"Varunapriya",        swaras:"S R2 G2 M1 P D3 N3", chakra:"Veda",   asc:"S R2 G2 M1 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M1 G2 R2 S", vadi:"D3", samvadi:"G2" },
  { num:25, name:"Mararanjani",        swaras:"S R2 G3 M1 P D1 N1", chakra:"Bana",   asc:"S R2 G3 M1 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M1 G3 R2 S", vadi:"G3", samvadi:"N1" },
  { num:26, name:"Charukesi",          swaras:"S R2 G3 M1 P D1 N2", chakra:"Bana",   asc:"S R2 G3 M1 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M1 G3 R2 S", vadi:"G3", samvadi:"D1" },
  { num:27, name:"Sarasangi",          swaras:"S R2 G3 M1 P D1 N3", chakra:"Bana",   asc:"S R2 G3 M1 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M1 G3 R2 S", vadi:"G3", samvadi:"N3" },
  { num:28, name:"Harikambhoji",       swaras:"S R2 G3 M1 P D2 N2", chakra:"Bana",   asc:"S R2 G3 M1 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M1 G3 R2 S", vadi:"G3", samvadi:"N2" },
  { num:29, name:"Dheerasankarabharanam", swaras:"S R2 G3 M1 P D2 N3", chakra:"Bana", asc:"S R2 G3 M1 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M1 G3 R2 S", vadi:"G3", samvadi:"N3" },
  { num:30, name:"Naganandini",        swaras:"S R2 G3 M1 P D3 N3", chakra:"Bana",   asc:"S R2 G3 M1 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M1 G3 R2 S", vadi:"R2", samvadi:"D3" },
  { num:31, name:"Yagapriya",          swaras:"S R3 G3 M1 P D1 N1", chakra:"Rutu",   asc:"S R3 G3 M1 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M1 G3 R3 S", vadi:"G3", samvadi:"N1" },
  { num:32, name:"Ragavardhini",       swaras:"S R3 G3 M1 P D1 N2", chakra:"Rutu",   asc:"S R3 G3 M1 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M1 G3 R3 S", vadi:"G3", samvadi:"N2" },
  { num:33, name:"Gangeyabhushani",    swaras:"S R3 G3 M1 P D1 N3", chakra:"Rutu",   asc:"S R3 G3 M1 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M1 G3 R3 S", vadi:"G3", samvadi:"D1" },
  { num:34, name:"Vagadheeswari",      swaras:"S R3 G3 M1 P D2 N2", chakra:"Rutu",   asc:"S R3 G3 M1 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M1 G3 R3 S", vadi:"R3", samvadi:"D2" },
  { num:35, name:"Shulini",            swaras:"S R3 G3 M1 P D2 N3", chakra:"Rutu",   asc:"S R3 G3 M1 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M1 G3 R3 S", vadi:"G3", samvadi:"D2" },
  { num:36, name:"Chalanata",          swaras:"S R3 G3 M1 P D3 N3", chakra:"Rutu",   asc:"S R3 G3 M1 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M1 G3 R3 S", vadi:"G3", samvadi:"D3" },
  { num:37, name:"Salagam",            swaras:"S R1 G1 M2 P D1 N1", chakra:"Rishi",  asc:"S R1 G1 M2 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M2 G1 R1 S", vadi:"M2", samvadi:"S" },
  { num:38, name:"Jalarnavam",         swaras:"S R1 G1 M2 P D1 N2", chakra:"Rishi",  asc:"S R1 G1 M2 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M2 G1 R1 S", vadi:"M2", samvadi:"R1" },
  { num:39, name:"Jhalavarali",        swaras:"S R1 G1 M2 P D1 N3", chakra:"Rishi",  asc:"S R1 G1 M2 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M2 G1 R1 S", vadi:"M2", samvadi:"S" },
  { num:40, name:"Navaneetam",         swaras:"S R1 G1 M2 P D2 N2", chakra:"Rishi",  asc:"S R1 G1 M2 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M2 G1 R1 S", vadi:"D2", samvadi:"G1" },
  { num:41, name:"Pavani",             swaras:"S R1 G1 M2 P D2 N3", chakra:"Rishi",  asc:"S R1 G1 M2 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M2 G1 R1 S", vadi:"M2", samvadi:"S" },
  { num:42, name:"Raghupriya",         swaras:"S R1 G1 M2 P D3 N3", chakra:"Rishi",  asc:"S R1 G1 M2 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M2 G1 R1 S", vadi:"D3", samvadi:"G1" },
  { num:43, name:"Gavambodhi",         swaras:"S R1 G2 M2 P D1 N1", chakra:"Vasu",   asc:"S R1 G2 M2 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M2 G2 R1 S", vadi:"M2", samvadi:"S" },
  { num:44, name:"Bhavapriya",         swaras:"S R1 G2 M2 P D1 N2", chakra:"Vasu",   asc:"S R1 G2 M2 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M2 G2 R1 S", vadi:"G2", samvadi:"N2" },
  { num:45, name:"Shubhapantuvarali",  swaras:"S R1 G2 M2 P D1 N3", chakra:"Vasu",   asc:"S R1 G2 M2 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M2 G2 R1 S", vadi:"G2", samvadi:"N3" },
  { num:46, name:"Shadvidhamargini",   swaras:"S R1 G2 M2 P D2 N2", chakra:"Vasu",   asc:"S R1 G2 M2 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M2 G2 R1 S", vadi:"M2", samvadi:"S" },
  { num:47, name:"Suvarnangi",         swaras:"S R1 G2 M2 P D2 N3", chakra:"Vasu",   asc:"S R1 G2 M2 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M2 G2 R1 S", vadi:"G2", samvadi:"D2" },
  { num:48, name:"Divyamani",          swaras:"S R1 G2 M2 P D3 N3", chakra:"Vasu",   asc:"S R1 G2 M2 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M2 G2 R1 S", vadi:"G2", samvadi:"D3" },
  { num:49, name:"Dhavalambari",       swaras:"S R1 G3 M2 P D1 N1", chakra:"Brahma", asc:"S R1 G3 M2 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M2 G3 R1 S", vadi:"G3", samvadi:"N1" },
  { num:50, name:"Namanarayani",       swaras:"S R1 G3 M2 P D1 N2", chakra:"Brahma", asc:"S R1 G3 M2 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M2 G3 R1 S", vadi:"G3", samvadi:"D1" },
  { num:51, name:"Kamavardhini",       swaras:"S R1 G3 M2 P D1 N3", chakra:"Brahma", asc:"S R1 G3 M2 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M2 G3 R1 S", vadi:"R1", samvadi:"D1" },
  { num:52, name:"Ramapriya",          swaras:"S R1 G3 M2 P D2 N2", chakra:"Brahma", asc:"S R1 G3 M2 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M2 G3 R1 S", vadi:"G3", samvadi:"N2" },
  { num:53, name:"Gamanasrama",        swaras:"S R1 G3 M2 P D2 N3", chakra:"Brahma", asc:"S R1 G3 M2 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M2 G3 R1 S", vadi:"G3", samvadi:"D2" },
  { num:54, name:"Vishwambhari",       swaras:"S R1 G3 M2 P D3 N3", chakra:"Brahma", asc:"S R1 G3 M2 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M2 G3 R1 S", vadi:"G3", samvadi:"D3" },
  { num:55, name:"Shamalangi",         swaras:"S R2 G2 M2 P D1 N1", chakra:"Disi",   asc:"S R2 G2 M2 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M2 G2 R2 S", vadi:"M2", samvadi:"S" },
  { num:56, name:"Shanmukhapriya",     swaras:"S R2 G2 M2 P D1 N2", chakra:"Disi",   asc:"S R2 G2 M2 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M2 G2 R2 S", vadi:"G2", samvadi:"N2" },
  { num:57, name:"Simhendramadhyamam", swaras:"S R2 G2 M2 P D1 N3", chakra:"Disi",   asc:"S R2 G2 M2 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M2 G2 R2 S", vadi:"G2", samvadi:"N3" },
  { num:58, name:"Hemavati",           swaras:"S R2 G2 M2 P D2 N2", chakra:"Disi",   asc:"S R2 G2 M2 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M2 G2 R2 S", vadi:"M2", samvadi:"S" },
  { num:59, name:"Dharmavati",         swaras:"S R2 G2 M2 P D2 N3", chakra:"Disi",   asc:"S R2 G2 M2 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M2 G2 R2 S", vadi:"G2", samvadi:"D2" },
  { num:60, name:"Neetimati",          swaras:"S R2 G2 M2 P D3 N3", chakra:"Disi",   asc:"S R2 G2 M2 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M2 G2 R2 S", vadi:"D3", samvadi:"G2" },
  { num:61, name:"Kantamani",          swaras:"S R2 G3 M2 P D1 N1", chakra:"Rudra",  asc:"S R2 G3 M2 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M2 G3 R2 S", vadi:"G3", samvadi:"N1" },
  { num:62, name:"Rishabhapriya",      swaras:"S R2 G3 M2 P D1 N2", chakra:"Rudra",  asc:"S R2 G3 M2 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M2 G3 R2 S", vadi:"G3", samvadi:"D1" },
  { num:63, name:"Latangi",            swaras:"S R2 G3 M2 P D1 N3", chakra:"Rudra",  asc:"S R2 G3 M2 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M2 G3 R2 S", vadi:"G3", samvadi:"N3" },
  { num:64, name:"Vachaspati",         swaras:"S R2 G3 M2 P D2 N2", chakra:"Rudra",  asc:"S R2 G3 M2 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M2 G3 R2 S", vadi:"M2", samvadi:"S" },
  { num:65, name:"Mechakalyani",       swaras:"S R2 G3 M2 P D2 N3", chakra:"Rudra",  asc:"S R2 G3 M2 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M2 G3 R2 S", vadi:"G3", samvadi:"N3" },
  { num:66, name:"Chitrambari",        swaras:"S R2 G3 M2 P D3 N3", chakra:"Rudra",  asc:"S R2 G3 M2 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M2 G3 R2 S", vadi:"G3", samvadi:"D3" },
  { num:67, name:"Sucharitra",         swaras:"S R3 G3 M2 P D1 N1", chakra:"Aditya", asc:"S R3 G3 M2 P D1 N1 Ṡ", desc:"Ṡ N1 D1 P M2 G3 R3 S", vadi:"G3", samvadi:"N1" },
  { num:68, name:"Jyotiswarupini",     swaras:"S R3 G3 M2 P D1 N2", chakra:"Aditya", asc:"S R3 G3 M2 P D1 N2 Ṡ", desc:"Ṡ N2 D1 P M2 G3 R3 S", vadi:"G3", samvadi:"D1" },
  { num:69, name:"Dhatuvardani",       swaras:"S R3 G3 M2 P D1 N3", chakra:"Aditya", asc:"S R3 G3 M2 P D1 N3 Ṡ", desc:"Ṡ N3 D1 P M2 G3 R3 S", vadi:"G3", samvadi:"N3" },
  { num:70, name:"Nasikabhushani",     swaras:"S R3 G3 M2 P D2 N2", chakra:"Aditya", asc:"S R3 G3 M2 P D2 N2 Ṡ", desc:"Ṡ N2 D2 P M2 G3 R3 S", vadi:"R3", samvadi:"D2" },
  { num:71, name:"Kosalam",            swaras:"S R3 G3 M2 P D2 N3", chakra:"Aditya", asc:"S R3 G3 M2 P D2 N3 Ṡ", desc:"Ṡ N3 D2 P M2 G3 R3 S", vadi:"G3", samvadi:"D2" },
  { num:72, name:"Rasikapriya",        swaras:"S R3 G3 M2 P D3 N3", chakra:"Aditya", asc:"S R3 G3 M2 P D3 N3 Ṡ", desc:"Ṡ N3 D3 P M2 G3 R3 S", vadi:"G3", samvadi:"D3" },
];

const SEMITONE_SWARAS = ["S","R1","R2/G1","R3/G2","G3","M1","M2","P","D1","D2/N1","D3/N2","N3"];
const SWARA_ORDER     = ["S","R1","R2/G1","R3/G2","G3","M1","M2","P","D1","D2/N1","D3/N2","N3"];
const CHAKRAS         = ["Indu","Netra","Agni","Veda","Bana","Rutu","Rishi","Vasu","Brahma","Disi","Rudra","Aditya"];

// ── Note names for Western ────────────────────────────────────────────────────
const NOTE_NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];

// ── Audio utilities ──────────────────────────────────────────────────────────
function detectPitch(buf, sr) {
  const SIZE = buf.length, MAX = Math.floor(SIZE / 2);
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  if (Math.sqrt(rms / SIZE) < 0.01) return null;
  let bestOff = -1, bestCorr = 0, lastCorr = 1;
  for (let off = 2; off < MAX; off++) {
    let c = 0;
    for (let i = 0; i < MAX; i++) c += Math.abs(buf[i] - buf[i + off]);
    c = 1 - c / MAX;
    if (c > 0.9 && c > lastCorr && c > bestCorr) { bestCorr = c; bestOff = off; }
    lastCorr = c;
  }
  return bestOff === -1 ? null : sr / bestOff;
}

function freqToSemitone(freq, saFreq) {
  if (!freq || !saFreq || freq <= 0 || saFreq <= 0) return null;
  const s = 12 * Math.log2(freq / saFreq), r = Math.round(s);
  if (Math.abs(s - r) > 0.4) return null;
  return ((r % 12) + 12) % 12;
}

function freqToNoteName(freq) {
  if (!freq || freq <= 0) return null;
  const midi = Math.round(12 * Math.log2(freq / 440) + 69);
  return NOTE_NAMES[((midi % 12) + 12) % 12];
}

function estimateTempo(freqs) {
  if (freqs.length < 10) return null;
  // Count note onsets (pitch changes) per second sampled at ~20Hz
  let changes = 0;
  for (let i = 1; i < freqs.length; i++) {
    if (Math.abs(freqs[i] - freqs[i-1]) > 20) changes++;
  }
  const bpm = Math.round((changes / (freqs.length / 20)) * 60 / 2);
  return bpm > 20 && bpm < 300 ? bpm : null;
}

function localRaagaMatch(swaraSet) {
  const scores = MELAKARTAS.map(r => {
    const rs = r.swaras.split(" "); let sc = 0;
    swaraSet.forEach(s => { if (s.split("/").some(p => rs.includes(p))) sc++; });
    return { ...r, score: sc };
  }).sort((a,b) => b.score - a.score);
  return { ...scores[0],
    confidence: scores[0].score >= 5 ? "High" : scores[0].score >= 3 ? "Medium" : "Low",
    explanation: `Best local match with ${scores[0].score} swaras aligned.`,
    alternatives: scores.slice(1,3).map(r => ({ number: r.num, name: r.name, reason: `${r.score} swaras match` })),
    rasa: "—", time: "—" };
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function MusicIdentifier() {
  const [activeTab, setActiveTab] = useState("raaga"); // "raaga" | "classical"

  return (
    <div style={{ minHeight:"100vh", background:"#fdf6ec", fontFamily:"'Crimson Pro', Georgia, serif", color:"#2d1a08" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:#fdf0e0; }
        ::-webkit-scrollbar-thumb { background:#d4884a; border-radius:3px; }
        @keyframes fadeUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blinkRed { 0%,100%{opacity:1} 50%{opacity:0.25} }
        @keyframes sway     { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }
        .fade-up { animation:fadeUp 0.45s ease forwards; }
        .rec-dot { animation:blinkRed 1.1s ease infinite; }
        .sway    { animation:sway 2.8s ease-in-out infinite; display:inline-block; }
        .card { background:#ffffff; border:1.5px solid #e8d5b2; border-radius:14px; box-shadow:0 2px 10px rgba(160,100,30,0.07); }
        .card-blue { background:#ffffff; border:1.5px solid #bfdbfe; border-radius:14px; box-shadow:0 2px 10px rgba(30,80,160,0.07); }
        .swara-pill { display:inline-flex; align-items:center; padding:5px 13px; border-radius:20px; font-size:0.82rem; font-weight:600; border:1.5px solid #e0c898; background:#fdf6ec; color:#b87840; transition:all 0.22s ease; font-family:'Crimson Pro',Georgia,serif; }
        .swara-pill.on { background:linear-gradient(135deg,#fef3c7,#fde68a); border-color:#d97706; color:#78350f; box-shadow:0 2px 8px rgba(217,119,6,0.18); transform:scale(1.06); }
        .note-pill { display:inline-flex; align-items:center; padding:5px 13px; border-radius:20px; font-size:0.82rem; font-weight:600; border:1.5px solid #bfdbfe; background:#eff6ff; color:#3b82f6; transition:all 0.22s ease; font-family:'Crimson Pro',Georgia,serif; }
        .note-pill.on { background:linear-gradient(135deg,#dbeafe,#bfdbfe); border-color:#3b82f6; color:#1e40af; box-shadow:0 2px 8px rgba(59,130,246,0.18); transform:scale(1.06); }
        .section-label { font-size:0.68rem; font-weight:700; letter-spacing:0.22em; margin-bottom:10px; font-family:'Crimson Pro',Georgia,serif; }
        .sl-amber { color:#c2700a; }
        .sl-blue  { color:#1d4ed8; }
        .btn-amber { width:100%; padding:15px; border:none; border-radius:12px; cursor:pointer; font-family:'Crimson Pro',Georgia,serif; font-size:1.05rem; font-weight:700; letter-spacing:0.06em; transition:all 0.2s; background:linear-gradient(135deg,#b45309,#d97706); color:#fff; box-shadow:0 3px 14px rgba(180,83,9,0.28); }
        .btn-amber:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(180,83,9,0.36); }
        .btn-blue  { width:100%; padding:15px; border:none; border-radius:12px; cursor:pointer; font-family:'Crimson Pro',Georgia,serif; font-size:1.05rem; font-weight:700; letter-spacing:0.06em; transition:all 0.2s; background:linear-gradient(135deg,#1d4ed8,#3b82f6); color:#fff; box-shadow:0 3px 14px rgba(30,80,216,0.28); }
        .btn-blue:hover  { transform:translateY(-2px); box-shadow:0 6px 20px rgba(30,80,216,0.36); }
        .btn-stop  { width:100%; padding:15px; border:none; border-radius:12px; cursor:pointer; font-family:'Crimson Pro',Georgia,serif; font-size:1.05rem; font-weight:700; letter-spacing:0.06em; transition:all 0.2s; background:linear-gradient(135deg,#991b1b,#dc2626); color:#fff; box-shadow:0 3px 14px rgba(153,27,27,0.26); }
        .btn-stop:hover  { transform:translateY(-2px); }
        .btn-outline-amber { width:100%; padding:13px; border:1.5px solid #d97706; border-radius:12px; cursor:pointer; font-family:'Crimson Pro',Georgia,serif; font-size:1rem; font-weight:600; transition:all 0.2s; background:#fff; color:#b45309; }
        .btn-outline-amber:hover { background:#fffbf0; }
        .btn-outline-blue  { width:100%; padding:13px; border:1.5px solid #3b82f6; border-radius:12px; cursor:pointer; font-family:'Crimson Pro',Georgia,serif; font-size:1rem; font-weight:600; transition:all 0.2s; background:#fff; color:#1d4ed8; }
        .btn-outline-blue:hover  { background:#eff6ff; }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{
        background:"linear-gradient(135deg,#1e1b4b 0%,#312e81 35%,#4338ca 65%,#7c2d12 100%)",
        padding:"28px 20px 22px", textAlign:"center", position:"relative", overflow:"hidden",
        boxShadow:"0 4px 20px rgba(30,27,75,0.35)"
      }}>
        <div style={{ position:"absolute", inset:0, pointerEvents:"none",
          backgroundImage:`repeating-linear-gradient(90deg,transparent,transparent 19px,rgba(255,210,120,0.05) 19px,rgba(255,210,120,0.05) 21px),
            repeating-linear-gradient(0deg,transparent,transparent 19px,rgba(255,210,120,0.03) 19px,rgba(255,210,120,0.03) 21px)` }}/>
        <div style={{ position:"relative" }}>
          <div style={{ fontSize:"2rem", marginBottom:6 }}>🎼</div>
          <h1 style={{ fontSize:"clamp(1.8rem,5vw,2.8rem)", fontWeight:700, color:"#fef3c7", letterSpacing:"0.06em", textShadow:"0 2px 10px rgba(0,0,0,0.3)", lineHeight:1 }}>
            Music Prajna
          </h1>
          <p style={{ color:"#a5b4fc", fontSize:"0.82rem", marginTop:6, letterSpacing:"0.2em", fontStyle:"italic" }}>
            Carnatic Raaga · Western Classical Identifier
          </p>
        </div>
      </header>

      {/* ── TOP NAV TABS ── */}
      <div style={{ background:"#fff", borderBottom:"2px solid #e8d5b2", position:"sticky", top:0, zIndex:10 }}>
        <div style={{ maxWidth:680, margin:"0 auto", display:"flex" }}>
          {[
            { key:"raaga",     icon:"🎵", label:"Raaga Prajna",    sub:"72 Melakarta" },
            { key:"classical", icon:"🎻", label:"Classical ID",    sub:"Symphonies · Operas" },
          ].map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
              flex:1, padding:"14px 8px", border:"none", background:"transparent", cursor:"pointer",
              fontFamily:"'Crimson Pro',Georgia,serif", transition:"all 0.2s",
              borderBottom: activeTab===t.key
                ? `3px solid ${t.key==="raaga" ? "#d97706" : "#3b82f6"}`
                : "3px solid transparent",
            }}>
              <div style={{ fontSize:"1.3rem", marginBottom:2 }}>{t.icon}</div>
              <div style={{ fontSize:"0.88rem", fontWeight:700, color: activeTab===t.key ? (t.key==="raaga"?"#b45309":"#1d4ed8") : "#a07040" }}>{t.label}</div>
              <div style={{ fontSize:"0.68rem", color:"#b89060", letterSpacing:"0.08em" }}>{t.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* ── TAB CONTENT ── */}
      <main style={{ maxWidth:680, margin:"0 auto", padding:"20px 16px 64px" }}>
        {activeTab === "raaga"     && <RaagaTab />}
        {activeTab === "classical" && <ClassicalTab />}
      </main>

      <footer style={{ textAlign:"center", padding:"16px", borderTop:"1px solid #e8d4b0", background:"#fdf0e0", color:"#c4a060", fontSize:"0.72rem", letterSpacing:"0.14em" }}>
        MUSIC PRAJNA · CARNATIC &amp; WESTERN CLASSICAL · POWERED BY CLAUDE AI
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// RAAGA TAB
// ═══════════════════════════════════════════════════════════════════════════════
function RaagaTab() {
  const [mode, setMode] = useState("idle");
  const [detectedSwaras, setDetectedSwaras] = useState(new Set());
  const [saFreq, setSaFreq] = useState(null);
  const [saSet, setSaSet] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [currentNote, setCurrentNote] = useState(null);
  const [currentPitch, setCurrentPitch] = useState(null);
  const [log, setLog] = useState([]);
  const [pitchHistory, setPitchHistory] = useState([]);
  const [topCandidates, setTopCandidates] = useState([]);
  const [uploadedFile, setUploadedFile] = useState(null);

  const audioCtxRef = useRef(null), analyserRef = useRef(null), streamRef = useRef(null);
  const rafRef = useRef(null), swararSetRef = useRef(new Set());
  const freqSamplesRef = useRef([]), pitchHistRef = useRef([]);
  const fileInputRef = useRef(null);

  useEffect(() => { swararSetRef.current = detectedSwaras; }, [detectedSwaras]);
  const addLog = (msg) => setLog(p => [msg, ...p].slice(0,6));

  const refreshCandidates = (swaraSet) => {
    const top = MELAKARTAS.map(r => {
      const rs = r.swaras.split(" "); let sc = 0;
      swaraSet.forEach(s => { if (s.split("/").some(p => rs.includes(p))) sc++; });
      return { raaga:r, score:sc };
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
    setTopCandidates(top);
  };

  const tick = useCallback(() => {
    const analyser = analyserRef.current; if (!analyser) return;
    const buf = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buf);
    const freq = detectPitch(buf, audioCtxRef.current.sampleRate);
    if (freq && freq > 60 && freq < 1400) {
      freqSamplesRef.current.push(freq);
      setCurrentPitch(Math.round(freq));
      pitchHistRef.current = [...pitchHistRef.current, freq].slice(-80);
      setPitchHistory([...pitchHistRef.current]);
      const saF = freqSamplesRef.current.length >= 30
        ? (() => { const s=[...freqSamplesRef.current].sort((a,b)=>a-b); const l=s.slice(0,Math.ceil(s.length*0.1)); return l.reduce((a,b)=>a+b,0)/l.length; })()
        : null;
      if (saF && !saSet) { setSaFreq(saF); setSaSet(true); addLog(`🎵 Sa ≈ ${Math.round(saF)} Hz`); }
      if (saF) {
        const semi = freqToSemitone(freq, saF);
        if (semi !== null) {
          const swara = SEMITONE_SWARAS[semi]; setCurrentNote(swara);
          if (!swararSetRef.current.has(swara)) {
            swararSetRef.current = new Set([...swararSetRef.current, swara]);
            setDetectedSwaras(new Set(swararSetRef.current));
            addLog(`♩ ${swara}`); refreshCandidates(new Set(swararSetRef.current));
          }
        }
      }
    } else { setCurrentPitch(null); setCurrentNote(null); }
    rafRef.current = requestAnimationFrame(tick);
  }, [saSet]);

  const startRecording = async () => {
    try {
      setError(null); setResult(null); setDetectedSwaras(new Set()); setSaFreq(null); setSaSet(false);
      swararSetRef.current = new Set(); freqSamplesRef.current = []; pitchHistRef.current = [];
      setPitchHistory([]); setTopCandidates([]);
      const stream = await navigator.mediaDevices.getUserMedia({ audio:true, video:false });
      streamRef.current = stream;
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser(); analyser.fftSize = 2048;
      ctx.createMediaStreamSource(stream).connect(analyser);
      analyserRef.current = analyser;
      setMode("recording"); addLog("🎙️ Listening — play your raaga"); tick();
    } catch { setError("Microphone access denied."); }
  };

  const stopRecording = () => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t=>t.stop());
    if (audioCtxRef.current) audioCtxRef.current.close();
    setMode("idle"); addLog("⏹ Stopped");
    if (swararSetRef.current.size >= 3) identifyRaaga(swararSetRef.current);
    else setError("Too few notes detected. Play more clearly.");
  };

  const handleFile = async (file) => {
    if (!file) return;
    setUploadedFile(file); setError(null); setResult(null);
    setDetectedSwaras(new Set()); setSaFreq(null); setSaSet(false);
    swararSetRef.current = new Set(); freqSamplesRef.current = []; pitchHistRef.current = [];
    setPitchHistory([]); setMode("analyzing"); addLog(`📂 ${file.name}`);
    try {
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      const audioBuf = await ctx.decodeAudioData(await file.arrayBuffer());
      const data = audioBuf.getChannelData(0), sr = audioBuf.sampleRate;
      const hop = Math.floor(sr/20), localFreqs = [];
      for (let i=0; i+2048<data.length; i+=hop) {
        const f = detectPitch(data.slice(i,i+2048), sr);
        if (f && f>60 && f<1400) localFreqs.push(f);
      }
      if (localFreqs.length < 5) { setError("Pitch not clear enough."); setMode("idle"); ctx.close(); return; }
      const sorted=[...localFreqs].sort((a,b)=>a-b);
      const low=sorted.slice(0,Math.ceil(sorted.length*0.08));
      const detSa=low.reduce((a,b)=>a+b,0)/low.length;
      setSaFreq(detSa); setSaSet(true); addLog(`🎵 Sa ≈ ${Math.round(detSa)} Hz`);
      const swaraSet=new Set();
      localFreqs.forEach(f=>{const s=freqToSemitone(f,detSa); if(s!==null) swaraSet.add(SEMITONE_SWARAS[s]);});
      setDetectedSwaras(swaraSet); addLog(`✅ ${swaraSet.size} swaras`);
      ctx.close(); identifyRaaga(swaraSet);
    } catch { setError("Could not decode audio. Try MP3, WAV, OGG, M4A."); setMode("idle"); }
  };

  const identifyRaaga = async (swaraSet) => {
    setMode("analyzing");
    const prompt = `You are an expert in Carnatic music and the 72 Melakarta raaga system.\n\nDetected swaras: ${[...swaraSet].join(", ")}\n\nSwara legend: R1=Shuddha Rishabha, R2/G1=Chatushruti R/Shuddha G, R3/G2=Shatshruti R/Sadharana G, G3=Antara Gandhara, M1=Shuddha Madhyama, M2=Prati Madhyama, D1=Shuddha Dhaivata, D2/N1=Chatushruti D/Shuddha N, D3/N2=Shatshruti D/Kaisiki N, N3=Kakali Nishada\n\nAll 72 Melakartas:\n${MELAKARTAS.map(m=>`${m.num}. ${m.name} (${m.chakra}) — ${m.swaras}`).join("\n")}\n\nRespond ONLY in JSON:\n{"number":29,"name":"Dheerasankarabharanam","confidence":"High","explanation":"...","alternatives":[{"number":28,"name":"Harikambhoji","reason":"..."}],"rasa":"...","time":"..."}`;
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{role:"user",content:prompt}] })
      });
      const d = await resp.json();
      const txt = d.content?.map(c=>c.text||"").join("")||"";
      const m = txt.replace(/```json|```/g,"").trim().match(/\{[\s\S]*\}/);
      if (!m) throw new Error();
      const parsed = JSON.parse(m[0]);
      const full = MELAKARTAS.find(r=>r.num===parsed.number)||{};
      setResult({...parsed,...full}); setMode("result"); addLog(`🎶 ${parsed.name}`);
    } catch {
      const r=localRaagaMatch(swaraSet); setResult(r); setMode("result"); addLog(`🎶 ${r.name} (local)`);
    }
  };

  const reset = () => {
    setMode("idle"); setResult(null); setDetectedSwaras(new Set()); setSaFreq(null); setSaSet(false);
    setCurrentPitch(null); setCurrentNote(null); setLog([]); setTopCandidates([]);
    setPitchHistory([]); setUploadedFile(null);
    swararSetRef.current=new Set(); freqSamplesRef.current=[]; pitchHistRef.current=[];
  };

  const confStyle = (c) => ({
    High:   {bg:"#dcfce7",color:"#166534",border:"#86efac"},
    Medium: {bg:"#fef9c3",color:"#854d0e",border:"#fde047"},
    Low:    {bg:"#fee2e2",color:"#991b1b",border:"#fca5a5"},
  }[c]||{bg:"#f1f5f9",color:"#64748b",border:"#cbd5e1"});

  return (
    <div className="fade-up">
      {/* Tabs: Mic / File */}
      <div style={{ display:"flex", gap:0, background:"#f5e8d0", borderRadius:12, padding:4, marginBottom:20 }}>
        {[{label:"🎙 Live Microphone",action:null},{label:"📂 Audio File",action:()=>fileInputRef.current.click()}].map(({label,action},i)=>(
          <div key={i} onClick={action||undefined} style={{
            flex:1, padding:"11px", textAlign:"center", borderRadius:9, cursor:action?"pointer":"default",
            fontSize:"0.9rem", fontWeight:600, letterSpacing:"0.04em", fontFamily:"'Crimson Pro',Georgia,serif", transition:"all 0.2s",
            background:!action?"#fff":"transparent", color:!action?"#b45309":"#a07040",
            boxShadow:!action?"0 1px 6px rgba(160,100,30,0.13)":"none"
          }}>{label}</div>
        ))}
      </div>
      <input type="file" accept="audio/*" ref={fileInputRef} onChange={e=>handleFile(e.target.files[0])} style={{display:"none"}}/>

      {/* Recording card */}
      {(mode==="idle"||mode==="recording") && !result && (
        <>
          <div className="card" style={{padding:"24px",marginBottom:16}}>
            {mode==="idle" ? (
              <>
                <p style={{color:"#78430e",fontSize:"0.92rem",lineHeight:1.75,marginBottom:20}}>
                  Tap <strong>Start Recording</strong> and play or sing your raaga for <strong>20–30 seconds</strong>. The app detects each swara in real time and uses AI to identify the Melakarta.
                </p>
                <button className="btn-amber" onClick={startRecording}>▶ Start Recording</button>
                <p style={{textAlign:"center",color:"#b89060",fontSize:"0.78rem",marginTop:12}}>Or tap <strong>Audio File</strong> above to analyse a WhatsApp / recorded file</p>
              </>
            ) : (
              <>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,padding:"10px 14px",background:"#fff5f5",borderRadius:10,border:"1px solid #fecaca"}}>
                  <div className="rec-dot" style={{width:10,height:10,borderRadius:"50%",background:"#ef4444",flexShrink:0}}/>
                  <span style={{color:"#dc2626",fontWeight:700,fontSize:"0.9rem"}}>Recording…</span>
                  {currentNote && <span style={{marginLeft:"auto",background:"#fef3c7",color:"#92400e",padding:"2px 12px",borderRadius:12,fontSize:"0.88rem",fontWeight:700}}>♩ {currentNote}</span>}
                  {currentPitch && <span style={{color:"#b87840",fontSize:"0.8rem"}}>{currentPitch} Hz</span>}
                </div>
                <div style={{height:60,background:"#fffbf3",borderRadius:10,overflow:"hidden",border:"1px solid #e8d4b0",marginBottom:16,position:"relative"}}>
                  <svg width="100%" height="100%" viewBox={`0 0 ${Math.max(pitchHistory.length,1)} 60`} preserveAspectRatio="none">
                    <defs><linearGradient id="wg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#b45309" stopOpacity="0.35"/><stop offset="100%" stopColor="#d97706" stopOpacity="0.95"/></linearGradient></defs>
                    {pitchHistory.length>1&&<polyline points={pitchHistory.map((f,i)=>{const y=60-((f-80)/(1200-80))*60;return `${i},${Math.max(2,Math.min(58,y))}`;}).join(" ")} fill="none" stroke="url(#wg)" strokeWidth="2" strokeLinejoin="round"/>}
                  </svg>
                  {!saSet&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#c4a060",fontSize:"0.8rem"}}>Detecting tonic (Sa)…</div>}
                </div>
                <button className="btn-stop" onClick={stopRecording}>⏹ Stop &amp; Identify Raaga</button>
              </>
            )}
          </div>

          {saSet&&saFreq&&<div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 16px",background:"#f0fdf4",border:"1px solid #86efac",borderRadius:10,marginBottom:14}}><span>🎵</span><span style={{color:"#166534",fontSize:"0.88rem"}}>Sa ≈ <strong>{Math.round(saFreq)} Hz</strong></span></div>}

          {detectedSwaras.size>0&&<div className="card" style={{padding:"16px 20px",marginBottom:14}}><p className="section-label sl-amber">SWARAS DETECTED</p><div style={{display:"flex",flexWrap:"wrap",gap:7}}>{SWARA_ORDER.map(s=><span key={s} className={`swara-pill ${detectedSwaras.has(s)?"on":""}`}>{s}</span>)}</div></div>}

          {topCandidates.length>0&&mode==="recording"&&<div className="card" style={{padding:"14px 20px",marginBottom:14}}><p className="section-label sl-amber">LIVE CANDIDATES</p>{topCandidates.map(({raaga,score},i)=><div key={raaga.num} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:i<topCandidates.length-1?"1px solid #f5e8d0":"none"}}><div style={{display:"flex",alignItems:"center",gap:10}}><span style={{width:26,height:26,borderRadius:"50%",background:"#fef3c7",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.7rem",color:"#92400e",fontWeight:700,flexShrink:0}}>{raaga.num}</span><span style={{color:"#7c2d12",fontWeight:600}}>{raaga.name}</span></div><div style={{display:"flex",gap:3}}>{Array.from({length:7}).map((_,j)=><div key={j} style={{width:7,height:7,borderRadius:"50%",background:j<score?"#d97706":"#e8d4b0"}}/>)}</div></div>)}</div>}

          {log.length>0&&<div style={{background:"#fffbf3",border:"1px solid #e8d4b0",borderRadius:10,padding:"12px 16px",marginBottom:14}}>{log.map((l,i)=><p key={i} style={{fontSize:"0.78rem",fontFamily:"monospace",margin:"2px 0",color:i===0?"#92400e":"#c4a060",fontWeight:i===0?700:400}}>{l}</p>)}</div>}
          {error&&<div style={{background:"#fff5f5",border:"1px solid #fecaca",borderRadius:10,padding:"12px 16px",color:"#991b1b",fontSize:"0.88rem"}}>{error}</div>}

          {/* 72 Melakarta reference */}
          <div style={{marginTop:24}}>
            <p className="section-label sl-amber">72 MELAKARTA CHAKRAS</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))",gap:8}}>
              {CHAKRAS.map((chakra,ci)=>(
                <div key={chakra} style={{background:"#ffffff",border:"1px solid #e8d5b2",borderRadius:10,padding:"10px 12px"}}>
                  <p style={{fontSize:"0.63rem",color:"#c2700a",fontWeight:700,letterSpacing:"0.1em",marginBottom:6}}>{ci+1}. {chakra.toUpperCase()}</p>
                  {MELAKARTAS.filter(m=>m.chakra===chakra).map(m=><p key={m.num} style={{fontSize:"0.7rem",color:"#78430e",lineHeight:1.65}}>{m.num}. {m.name}</p>)}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Analyzing */}
      {mode==="analyzing"&&<div style={{textAlign:"center",padding:"72px 20px"}}><div className="sway" style={{fontSize:"3.5rem",marginBottom:20}}>🎶</div><h2 style={{color:"#9a3412",fontSize:"1.5rem",fontWeight:600,marginBottom:8}}>Identifying Raaga…</h2><p style={{color:"#a07040",fontSize:"0.9rem"}}>{detectedSwaras.size} swaras detected · consulting AI</p><div style={{marginTop:20,display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>{[...detectedSwaras].map(s=><span key={s} className="swara-pill on">{s}</span>)}</div></div>}

      {/* Result */}
      {mode==="result"&&result&&(
        <>
          <div style={{background:"linear-gradient(135deg,#fffbf0 0%,#fef3e2 100%)",border:"2px solid #d97706",borderRadius:18,padding:"26px 22px",marginBottom:16,boxShadow:"0 4px 28px rgba(217,119,6,0.14)",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-24,right:-24,width:120,height:120,background:"radial-gradient(circle,rgba(251,191,36,0.18) 0%,transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
              <div>
                <p className="section-label sl-amber">IDENTIFIED RAAGA</p>
                <h2 style={{fontSize:"clamp(1.7rem,5vw,2.4rem)",fontWeight:700,color:"#7c2d12",lineHeight:1.1}}>{result.name}</h2>
                <p style={{color:"#c2410c",marginTop:6,fontSize:"0.95rem",fontStyle:"italic"}}>Melakarta #{result.num} · Chakra {CHAKRAS.indexOf(result.chakra)+1}: {result.chakra}</p>
              </div>
              {result.confidence&&(()=>{const c=confStyle(result.confidence);return <div style={{padding:"6px 16px",borderRadius:20,background:c.bg,color:c.color,border:`1.5px solid ${c.border}`,fontSize:"0.8rem",fontWeight:700,flexShrink:0}}>{result.confidence}</div>;})()}
            </div>
            <div style={{marginTop:20,padding:"14px 16px",background:"rgba(255,255,255,0.75)",borderRadius:12,border:"1px solid #e8d4b0"}}>
              <p className="section-label sl-amber">MELAKARTA SCALE</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>{(result.swaras||"").split(" ").map((s,i)=><span key={i} style={{padding:"5px 14px",borderRadius:8,background:"linear-gradient(135deg,#fef3c7,#fde68a)",border:"1px solid #d97706",color:"#78350f",fontSize:"0.95rem",fontWeight:700}}>{s}</span>)}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:10}}>
              {[["↑ Arohana",result.asc],["↓ Avarohana",result.desc]].map(([lbl,val])=>(
                <div key={lbl} style={{background:"rgba(255,255,255,0.65)",borderRadius:10,padding:"12px 14px",border:"1px solid #e8d4b0"}}>
                  <p style={{fontSize:"0.62rem",color:"#a07040",letterSpacing:"0.1em",fontWeight:700,marginBottom:5}}>{lbl}</p>
                  <p style={{color:"#9a3412",fontSize:"0.82rem",wordBreak:"break-all"}}>{val}</p>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",gap:8,marginTop:10}}>
              {[["Vādi",result.vadi],["Samvādi",result.samvadi],result.rasa&&result.rasa!=="—"?["Rasa",result.rasa]:null,result.time&&result.time!=="—"?["Best Time",result.time]:null].filter(Boolean).map(([lbl,val])=>(
                <div key={lbl} style={{background:"rgba(255,255,255,0.65)",borderRadius:10,padding:"10px",border:"1px solid #e8d4b0",textAlign:"center"}}>
                  <p style={{fontSize:"0.6rem",color:"#a07040",letterSpacing:"0.12em",fontWeight:700,marginBottom:3}}>{lbl.toUpperCase()}</p>
                  <p style={{color:"#7c2d12",fontSize:"0.92rem",fontWeight:600}}>{val}</p>
                </div>
              ))}
            </div>
            {result.explanation&&<p style={{marginTop:16,fontSize:"0.88rem",color:"#78430e",lineHeight:1.75,fontStyle:"italic",borderLeft:"3px solid #d97706",background:"rgba(255,255,255,0.5)",borderRadius:"0 8px 8px 0",padding:"10px 14px"}}>{result.explanation}</p>}
          </div>
          {result.alternatives?.length>0&&<div className="card" style={{padding:"18px 20px",marginBottom:14}}><p className="section-label sl-amber">POSSIBLE ALTERNATIVES</p>{result.alternatives.map((alt,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",gap:12,flexWrap:"wrap",borderBottom:i<result.alternatives.length-1?"1px solid #f5e8d0":"none"}}><span style={{color:"#9a3412",fontWeight:700}}>#{alt.number} {alt.name}</span><span style={{color:"#b87840",fontSize:"0.82rem"}}>{alt.reason}</span></div>)}</div>}
          <div className="card" style={{padding:"16px 20px",marginBottom:20}}>
            <p className="section-label sl-amber">SWARAS IN YOUR PERFORMANCE</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:7}}>{SWARA_ORDER.map(s=><span key={s} className={`swara-pill ${detectedSwaras.has(s)?"on":""}`}>{s}</span>)}</div>
            {saFreq&&<p style={{marginTop:10,fontSize:"0.76rem",color:"#b87840",fontStyle:"italic"}}>Sa ≈ {Math.round(saFreq)} Hz</p>}
          </div>
          <button className="btn-amber" onClick={reset}>🔁 Identify Another Raaga</button>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CLASSICAL TAB
// ═══════════════════════════════════════════════════════════════════════════════
function ClassicalTab() {
  const [mode, setMode] = useState("idle");
  const [detectedNotes, setDetectedNotes] = useState(new Set());
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [currentNote, setCurrentNote] = useState(null);
  const [currentPitch, setCurrentPitch] = useState(null);
  const [log, setLog] = useState([]);
  const [pitchHistory, setPitchHistory] = useState([]);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [audioFeatures, setAudioFeatures] = useState(null);

  const audioCtxRef = useRef(null), analyserRef = useRef(null), streamRef = useRef(null);
  const rafRef = useRef(null), notesSetRef = useRef(new Set());
  const freqSamplesRef = useRef([]), pitchHistRef = useRef([]);
  const fileInputRef = useRef(null);

  useEffect(() => { notesSetRef.current = detectedNotes; }, [detectedNotes]);
  const addLog = (msg) => setLog(p => [msg, ...p].slice(0,6));

  const tick = useCallback(() => {
    const analyser = analyserRef.current; if (!analyser) return;
    const buf = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buf);
    const freq = detectPitch(buf, audioCtxRef.current.sampleRate);
    if (freq && freq > 60 && freq < 2000) {
      freqSamplesRef.current.push(freq);
      setCurrentPitch(Math.round(freq));
      pitchHistRef.current = [...pitchHistRef.current, freq].slice(-80);
      setPitchHistory([...pitchHistRef.current]);
      const note = freqToNoteName(freq);
      if (note) {
        setCurrentNote(note);
        if (!notesSetRef.current.has(note)) {
          notesSetRef.current = new Set([...notesSetRef.current, note]);
          setDetectedNotes(new Set(notesSetRef.current));
          addLog(`♩ ${note}`);
        }
      }
    } else { setCurrentPitch(null); setCurrentNote(null); }
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startRecording = async () => {
    try {
      setError(null); setResult(null); setDetectedNotes(new Set()); setAudioFeatures(null);
      notesSetRef.current = new Set(); freqSamplesRef.current = []; pitchHistRef.current = [];
      setPitchHistory([]);
      const stream = await navigator.mediaDevices.getUserMedia({ audio:true, video:false });
      streamRef.current = stream;
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser(); analyser.fftSize = 2048;
      ctx.createMediaStreamSource(stream).connect(analyser);
      analyserRef.current = analyser;
      setMode("recording"); addLog("🎙️ Listening — play the piece"); tick();
    } catch { setError("Microphone access denied."); }
  };

  const stopRecording = () => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t=>t.stop());
    if (audioCtxRef.current) audioCtxRef.current.close();
    setMode("idle"); addLog("⏹ Stopped");
    if (notesSetRef.current.size >= 3) {
      const features = extractFeatures(freqSamplesRef.current);
      setAudioFeatures(features);
      identifyClassical(notesSetRef.current, features);
    } else setError("Too few notes detected. Play longer or louder.");
  };

  const handleFile = async (file) => {
    if (!file) return;
    setUploadedFile(file); setError(null); setResult(null);
    setDetectedNotes(new Set()); setAudioFeatures(null);
    notesSetRef.current = new Set(); freqSamplesRef.current = []; pitchHistRef.current = [];
    setPitchHistory([]); setMode("analyzing"); addLog(`📂 ${file.name}`);
    try {
      const ctx = new (window.AudioContext||window.webkitAudioContext)();
      const audioBuf = await ctx.decodeAudioData(await file.arrayBuffer());
      const data = audioBuf.getChannelData(0), sr = audioBuf.sampleRate;
      const hop = Math.floor(sr/20), localFreqs = [];
      for (let i=0; i+2048<data.length; i+=hop) {
        const f = detectPitch(data.slice(i,i+2048), sr);
        if (f && f>60 && f<2000) localFreqs.push(f);
      }
      if (localFreqs.length < 5) { setError("Pitch not clear enough."); setMode("idle"); ctx.close(); return; }
      const noteSet = new Set();
      localFreqs.forEach(f => { const n=freqToNoteName(f); if(n) noteSet.add(n); });
      setDetectedNotes(noteSet); addLog(`✅ ${noteSet.size} distinct notes`);
      const features = extractFeatures(localFreqs);
      setAudioFeatures(features);
      ctx.close(); identifyClassical(noteSet, features);
    } catch { setError("Could not decode audio. Try MP3, WAV, OGG, M4A."); setMode("idle"); }
  };

  const extractFeatures = (freqs) => {
    if (!freqs.length) return {};
    const sorted = [...freqs].sort((a,b)=>a-b);
    const minF = sorted[0], maxF = sorted[sorted.length-1];
    const avgF = freqs.reduce((a,b)=>a+b,0)/freqs.length;
    // Dominant note
    const noteCounts = {};
    freqs.forEach(f => { const n=freqToNoteName(f); if(n) noteCounts[n]=(noteCounts[n]||0)+1; });
    const dominantNote = Object.entries(noteCounts).sort((a,b)=>b[1]-a[1])[0]?.[0];
    // Key guess (very rough)
    const noteArr = Object.entries(noteCounts).sort((a,b)=>b[1]-a[1]).map(([n])=>n);
    // Tempo estimate
    const bpm = estimateTempo(freqs);
    // Range
    const rangeOctaves = Math.log2(maxF/minF).toFixed(1);
    return { minF:Math.round(minF), maxF:Math.round(maxF), avgF:Math.round(avgF), dominantNote, topNotes:noteArr.slice(0,5), bpm, rangeOctaves };
  };

  const identifyClassical = async (noteSet, features) => {
    setMode("analyzing");
    const noteList = [...noteSet].join(", ");
    const prompt = `You are an expert musicologist specialising in Western classical music — Baroque, Classical, Romantic, and Opera.

Audio analysis of a performance:
- Notes detected: ${noteList}
- Dominant note: ${features.dominantNote || "unknown"}
- Top notes by frequency: ${(features.topNotes||[]).join(", ")}
- Pitch range: ${features.minF}–${features.maxF} Hz (~${features.rangeOctaves} octaves)
- Estimated tempo: ${features.bpm ? features.bpm + " BPM" : "unclear"}

Based on these musical characteristics, identify the most likely classical piece. Consider:
- The note patterns and key signature these notes suggest
- Characteristic melodic intervals of famous works
- Composers: Bach, Handel, Vivaldi, Mozart, Haydn, Beethoven, Schubert, Chopin, Brahms, Tchaikovsky, Dvorak, Verdi, Puccini, Wagner, Debussy, Mahler and others

Respond ONLY in this exact JSON format:
{
  "title": "Symphony No. 5 in C minor, Op. 67 — 1st Movement",
  "composer": "Ludwig van Beethoven",
  "year": "1808",
  "era": "Classical",
  "genre": "Symphony",
  "confidence": "Medium",
  "key": "C minor",
  "mood": "Dramatic, intense, triumphant",
  "instruments": "Full orchestra — strings, woodwinds, brass, timpani",
  "explanation": "...",
  "alternatives": [
    {"title": "Piano Sonata No. 14 'Moonlight'", "composer": "Beethoven", "reason": "Similar minor key patterns"}
  ],
  "funFact": "..."
}`;

    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1200, messages:[{role:"user",content:prompt}] })
      });
      const d = await resp.json();
      const txt = d.content?.map(c=>c.text||"").join("")||"";
      const m = txt.replace(/```json|```/g,"").trim().match(/\{[\s\S]*\}/);
      if (!m) throw new Error();
      setResult(JSON.parse(m[0])); setMode("result"); addLog(`🎼 ${JSON.parse(m[0]).composer}`);
    } catch {
      setResult({
        title:"Could not identify",
        composer:"Unknown",
        year:"—", era:"—", genre:"—", confidence:"Low", key:"—",
        mood:"—", instruments:"—",
        explanation:"The audio features were insufficient for confident identification. Try recording a longer, clearer passage with the main melody prominent.",
        alternatives:[], funFact:""
      });
      setMode("result");
    }
  };

  const reset = () => {
    setMode("idle"); setResult(null); setDetectedNotes(new Set()); setAudioFeatures(null);
    setCurrentPitch(null); setCurrentNote(null); setLog([]); setPitchHistory([]);
    setUploadedFile(null); notesSetRef.current=new Set(); freqSamplesRef.current=[]; pitchHistRef.current=[];
  };

  const confStyle = (c) => ({
    High:   {bg:"#dbeafe",color:"#1e40af",border:"#93c5fd"},
    Medium: {bg:"#fef9c3",color:"#854d0e",border:"#fde047"},
    Low:    {bg:"#fee2e2",color:"#991b1b",border:"#fca5a5"},
  }[c]||{bg:"#f1f5f9",color:"#64748b",border:"#cbd5e1"});

  const ERA_COLORS = {
    "Baroque":   {bg:"#fdf4ff",border:"#e9d5ff",text:"#7e22ce"},
    "Classical": {bg:"#eff6ff",border:"#bfdbfe",text:"#1d4ed8"},
    "Romantic":  {bg:"#fff1f2",border:"#fecdd3",text:"#be123c"},
    "Opera":     {bg:"#fff7ed",border:"#fed7aa",text:"#c2410c"},
    "Modern":    {bg:"#f0fdf4",border:"#bbf7d0",text:"#15803d"},
  };

  return (
    <div className="fade-up">
      {/* Tabs */}
      <div style={{display:"flex",gap:0,background:"#eff6ff",borderRadius:12,padding:4,marginBottom:20}}>
        {[{label:"🎙 Live Microphone",action:null},{label:"📂 Audio File",action:()=>fileInputRef.current.click()}].map(({label,action},i)=>(
          <div key={i} onClick={action||undefined} style={{
            flex:1, padding:"11px", textAlign:"center", borderRadius:9, cursor:action?"pointer":"default",
            fontSize:"0.9rem", fontWeight:600, letterSpacing:"0.04em", fontFamily:"'Crimson Pro',Georgia,serif", transition:"all 0.2s",
            background:!action?"#fff":"transparent", color:!action?"#1d4ed8":"#6b8cba",
            boxShadow:!action?"0 1px 6px rgba(30,80,160,0.12)":"none"
          }}>{label}</div>
        ))}
      </div>
      <input type="file" accept="audio/*" ref={fileInputRef} onChange={e=>handleFile(e.target.files[0])} style={{display:"none"}}/>

      {(mode==="idle"||mode==="recording") && !result && (
        <>
          <div className="card-blue" style={{padding:"24px",marginBottom:16}}>
            {mode==="idle" ? (
              <>
                <p style={{color:"#1e3a5f",fontSize:"0.92rem",lineHeight:1.75,marginBottom:12}}>
                  Hum, sing, or play the main melody of any classical piece for <strong>20–30 seconds</strong>. Works with violin, piano, flute, voice — or upload a recording.
                </p>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20}}>
                  {["Bach","Mozart","Beethoven","Chopin","Tchaikovsky","Verdi","Puccini","Wagner","Brahms","Vivaldi","Handel","Schubert"].map(c=>(
                    <span key={c} style={{padding:"3px 12px",borderRadius:20,background:"#dbeafe",color:"#1e40af",fontSize:"0.75rem",fontWeight:600,border:"1px solid #bfdbfe"}}>{c}</span>
                  ))}
                </div>
                <button className="btn-blue" onClick={startRecording}>▶ Start Recording</button>
                <p style={{textAlign:"center",color:"#6b8cba",fontSize:"0.78rem",marginTop:12}}>Or tap <strong>Audio File</strong> above to load a recording</p>
              </>
            ) : (
              <>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,padding:"10px 14px",background:"#fff5f5",borderRadius:10,border:"1px solid #fecaca"}}>
                  <div className="rec-dot" style={{width:10,height:10,borderRadius:"50%",background:"#ef4444",flexShrink:0}}/>
                  <span style={{color:"#dc2626",fontWeight:700,fontSize:"0.9rem"}}>Recording…</span>
                  {currentNote && <span style={{marginLeft:"auto",background:"#dbeafe",color:"#1e40af",padding:"2px 12px",borderRadius:12,fontSize:"0.88rem",fontWeight:700}}>♩ {currentNote}</span>}
                  {currentPitch && <span style={{color:"#3b82f6",fontSize:"0.8rem"}}>{currentPitch} Hz</span>}
                </div>
                <div style={{height:60,background:"#f8faff",borderRadius:10,overflow:"hidden",border:"1px solid #bfdbfe",marginBottom:16,position:"relative"}}>
                  <svg width="100%" height="100%" viewBox={`0 0 ${Math.max(pitchHistory.length,1)} 60`} preserveAspectRatio="none">
                    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.3"/><stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9"/></linearGradient></defs>
                    {pitchHistory.length>1&&<polyline points={pitchHistory.map((f,i)=>{const y=60-((f-80)/(2000-80))*60;return `${i},${Math.max(2,Math.min(58,y))}`;}).join(" ")} fill="none" stroke="url(#bg)" strokeWidth="2" strokeLinejoin="round"/>}
                  </svg>
                  {pitchHistory.length===0&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#93c5fd",fontSize:"0.8rem"}}>Listening for melody…</div>}
                </div>
                <button className="btn-stop" onClick={stopRecording}>⏹ Stop &amp; Identify Piece</button>
              </>
            )}
          </div>

          {detectedNotes.size>0&&(
            <div className="card-blue" style={{padding:"16px 20px",marginBottom:14}}>
              <p className="section-label sl-blue">NOTES DETECTED</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                {NOTE_NAMES.map(n=><span key={n} className={`note-pill ${detectedNotes.has(n)?"on":""}`}>{n}</span>)}
              </div>
            </div>
          )}

          {log.length>0&&<div style={{background:"#f8faff",border:"1px solid #bfdbfe",borderRadius:10,padding:"12px 16px",marginBottom:14}}>{log.map((l,i)=><p key={i} style={{fontSize:"0.78rem",fontFamily:"monospace",margin:"2px 0",color:i===0?"#1e40af":"#93c5fd",fontWeight:i===0?700:400}}>{l}</p>)}</div>}
          {error&&<div style={{background:"#fff5f5",border:"1px solid #fecaca",borderRadius:10,padding:"12px 16px",color:"#991b1b",fontSize:"0.88rem",marginBottom:14}}>{error}</div>}

          {/* Composer reference grid */}
          <div style={{marginTop:24}}>
            <p className="section-label sl-blue">COMPOSERS &amp; ERAS COVERED</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:8}}>
              {[
                {era:"Baroque (1600–1750)",   composers:"Bach, Handel, Vivaldi, Telemann, Monteverdi"},
                {era:"Classical (1750–1820)", composers:"Mozart, Haydn, Beethoven, Clementi"},
                {era:"Romantic (1820–1900)",  composers:"Schubert, Chopin, Brahms, Liszt, Schumann, Dvořák, Tchaikovsky, Grieg, Mahler"},
                {era:"Opera",                 composers:"Verdi, Puccini, Wagner, Rossini, Donizetti, Bellini, Bizet"},
                {era:"Modern (1900+)",         composers:"Debussy, Ravel, Stravinsky, Bartók, Prokofiev, Shostakovich"},
              ].map(({era,composers})=>(
                <div key={era} style={{background:"#ffffff",border:"1px solid #bfdbfe",borderRadius:10,padding:"10px 12px"}}>
                  <p style={{fontSize:"0.63rem",color:"#1d4ed8",fontWeight:700,letterSpacing:"0.08em",marginBottom:6}}>{era.toUpperCase()}</p>
                  <p style={{fontSize:"0.7rem",color:"#1e3a5f",lineHeight:1.65}}>{composers}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Analyzing */}
      {mode==="analyzing"&&(
        <div style={{textAlign:"center",padding:"72px 20px"}}>
          <div className="sway" style={{fontSize:"3.5rem",marginBottom:20}}>🎻</div>
          <h2 style={{color:"#1d4ed8",fontSize:"1.5rem",fontWeight:600,marginBottom:8}}>Identifying Piece…</h2>
          <p style={{color:"#6b8cba",fontSize:"0.9rem"}}>{detectedNotes.size} notes detected · consulting AI</p>
          <div style={{marginTop:20,display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
            {[...detectedNotes].map(n=><span key={n} className="note-pill on">{n}</span>)}
          </div>
        </div>
      )}

      {/* Result */}
      {mode==="result"&&result&&(
        <>
          <div style={{
            background:"linear-gradient(135deg,#f0f7ff 0%,#e8f0fe 100%)",
            border:"2px solid #3b82f6", borderRadius:18, padding:"26px 22px", marginBottom:16,
            boxShadow:"0 4px 28px rgba(59,130,246,0.14)", position:"relative", overflow:"hidden"
          }}>
            <div style={{position:"absolute",top:-24,right:-24,width:130,height:130,background:"radial-gradient(circle,rgba(59,130,246,0.12) 0%,transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
              <div style={{flex:1}}>
                <p className="section-label sl-blue">IDENTIFIED PIECE</p>
                <h2 style={{fontSize:"clamp(1.3rem,4vw,1.9rem)",fontWeight:700,color:"#1e3a8a",lineHeight:1.2}}>{result.title}</h2>
                <p style={{color:"#2563eb",marginTop:6,fontSize:"1.05rem",fontWeight:600}}>{result.composer}</p>
                <p style={{color:"#6b8cba",marginTop:2,fontSize:"0.85rem",fontStyle:"italic"}}>{result.year && result.year!=="—" ? `Composed ${result.year}` : ""}</p>
              </div>
              {result.confidence&&(()=>{const c=confStyle(result.confidence);return <div style={{padding:"6px 16px",borderRadius:20,background:c.bg,color:c.color,border:`1.5px solid ${c.border}`,fontSize:"0.8rem",fontWeight:700,flexShrink:0}}>{result.confidence}</div>;})()}
            </div>

            {/* Tags row */}
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:16}}>
              {[
                result.era&&result.era!=="—"   ? {label:result.era,   style:ERA_COLORS[result.era]||ERA_COLORS["Classical"]} : null,
                result.genre&&result.genre!=="—"? {label:result.genre, style:{bg:"#f0fdf4",border:"#86efac",text:"#166534"}} : null,
                result.key&&result.key!=="—"    ? {label:`Key: ${result.key}`, style:{bg:"#fff7ed",border:"#fed7aa",text:"#c2410c"}} : null,
              ].filter(Boolean).map(({label,style},i)=>(
                <span key={i} style={{padding:"4px 14px",borderRadius:20,background:style.bg,color:style.text,border:`1px solid ${style.border}`,fontSize:"0.8rem",fontWeight:700}}>{label}</span>
              ))}
            </div>

            {/* Details grid */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8,marginTop:14}}>
              {[
                result.mood&&result.mood!=="—"             ? ["Mood",        result.mood]       : null,
                result.instruments&&result.instruments!=="—"? ["Instruments", result.instruments]: null,
              ].filter(Boolean).map(([lbl,val])=>(
                <div key={lbl} style={{background:"rgba(255,255,255,0.7)",borderRadius:10,padding:"12px 14px",border:"1px solid #bfdbfe"}}>
                  <p style={{fontSize:"0.62rem",color:"#6b8cba",letterSpacing:"0.12em",fontWeight:700,marginBottom:4}}>{lbl.toUpperCase()}</p>
                  <p style={{color:"#1e3a8a",fontSize:"0.88rem",fontWeight:500,lineHeight:1.5}}>{val}</p>
                </div>
              ))}
            </div>

            {result.explanation&&<p style={{marginTop:16,fontSize:"0.88rem",color:"#1e40af",lineHeight:1.75,fontStyle:"italic",borderLeft:"3px solid #3b82f6",background:"rgba(255,255,255,0.6)",borderRadius:"0 8px 8px 0",padding:"10px 14px"}}>{result.explanation}</p>}

            {result.funFact&&(
              <div style={{marginTop:14,background:"rgba(255,255,255,0.6)",borderRadius:10,padding:"12px 14px",border:"1px solid #bfdbfe"}}>
                <p style={{fontSize:"0.65rem",color:"#6b8cba",fontWeight:700,letterSpacing:"0.15em",marginBottom:4}}>🎵 FUN FACT</p>
                <p style={{fontSize:"0.85rem",color:"#1e3a8a",lineHeight:1.65}}>{result.funFact}</p>
              </div>
            )}
          </div>

          {/* Alternatives */}
          {result.alternatives?.length>0&&(
            <div className="card-blue" style={{padding:"18px 20px",marginBottom:14}}>
              <p className="section-label sl-blue">POSSIBLE ALTERNATIVES</p>
              {result.alternatives.map((alt,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"10px 0",gap:12,flexWrap:"wrap",borderBottom:i<result.alternatives.length-1?"1px solid #dbeafe":"none"}}>
                  <div><span style={{color:"#1e40af",fontWeight:700}}>{alt.title}</span>{alt.composer&&<span style={{color:"#6b8cba",fontSize:"0.85rem"}}> — {alt.composer}</span>}</div>
                  <span style={{color:"#3b82f6",fontSize:"0.82rem",flex:"0 1 180px",textAlign:"right"}}>{alt.reason}</span>
                </div>
              ))}
            </div>
          )}

          {/* Detected notes */}
          <div className="card-blue" style={{padding:"16px 20px",marginBottom:20}}>
            <p className="section-label sl-blue">NOTES DETECTED IN YOUR PERFORMANCE</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
              {NOTE_NAMES.map(n=><span key={n} className={`note-pill ${detectedNotes.has(n)?"on":""}`}>{n}</span>)}
            </div>
            {audioFeatures?.dominantNote&&<p style={{marginTop:10,fontSize:"0.76rem",color:"#3b82f6",fontStyle:"italic"}}>Dominant note: {audioFeatures.dominantNote} · Range: {audioFeatures.minF}–{audioFeatures.maxF} Hz{audioFeatures.bpm?` · ~${audioFeatures.bpm} BPM`:""}</p>}
          </div>

          <button className="btn-blue" onClick={reset}>🔁 Identify Another Piece</button>
        </>
      )}
    </div>
  );
}
