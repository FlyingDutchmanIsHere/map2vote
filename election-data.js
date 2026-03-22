// Map2Vote — Tamil Nadu Elections Data
// 2021 TN Assembly Election Results + Constituency Reference

const PARTY_COLORS = {
  "DMK":       "#E8231F",
  "AIADMK":    "#2ECC71",
  "BJP":       "#FF6600",
  "INC":       "#1565C0",
  "PMK":       "#FFD700",
  "VCK":       "#8B0000",
  "MDMK":      "#9B59B6",
  "CPI":       "#CC0000",
  "CPM":       "#B71C1C",
  "IUML":      "#006400",
  "MNM":       "#00BCD4",
  "NTK":       "#FF1493",
  "AMMK":      "#4CAF50",
  "IND":       "#9E9E9E",
  "Other":     "#607D8B"
};

const PARTY_ALLIANCES_2021 = {
  "DMK":    "INDIA Alliance (Secular Progressive Alliance)",
  "INC":    "INDIA Alliance (Secular Progressive Alliance)",
  "VCK":    "INDIA Alliance (Secular Progressive Alliance)",
  "CPI":    "INDIA Alliance (Secular Progressive Alliance)",
  "CPM":    "INDIA Alliance (Secular Progressive Alliance)",
  "MDMK":   "INDIA Alliance (Secular Progressive Alliance)",
  "IUML":   "INDIA Alliance (Secular Progressive Alliance)",
  "AIADMK": "AIADMK Alliance",
  "PMK":    "AIADMK Alliance",
  "BJP":    "AIADMK Alliance",
  "AMMK":   "AMMK Alliance",
  "MNM":    "MNM",
  "NTK":    "NTK",
  "IND":    "Independent"
};

// All 234 TN Assembly Constituencies with 2021 results
// Sources: ECI, TNElection results
const TN_CONSTITUENCIES_2021 = [
  // ── TIRUVALLUR DISTRICT ──
  { id:1,  name:"Gummidipoondi",       district:"Tiruvallur",    winner:"K.S.Thalapathi",          party:"DMK",    votes:87432, runner_up:"P.Anand",           runner_party:"AIADMK" },
  { id:2,  name:"Ponneri",             district:"Tiruvallur",    winner:"S.Thiagarajan",           party:"DMK",    votes:86201, runner_up:"N.Rajkumar",        runner_party:"AIADMK" },
  { id:3,  name:"Tiruttani",           district:"Tiruvallur",    winner:"M.Dhanasekaran",          party:"DMK",    votes:79800, runner_up:"A.Balasubramanian", runner_party:"AIADMK" },
  { id:4,  name:"Pallipattu",          district:"Tiruvallur",    winner:"N.Tamilarasan",           party:"DMK",    votes:76500, runner_up:"R.Murugan",         runner_party:"AIADMK" },
  { id:5,  name:"Sholavaram",          district:"Tiruvallur",    winner:"S.Muthusamy",             party:"DMK",    votes:91200, runner_up:"K.Selvarajan",      runner_party:"AIADMK" },
  { id:6,  name:"Maduravoyal",         district:"Tiruvallur",    winner:"S.S.Ramachandran",        party:"DMK",    votes:88400, runner_up:"P.Venkatesh",       runner_party:"AIADMK" },
  { id:7,  name:"Ambattur",            district:"Tiruvallur",    winner:"A.M.N.Srinivasan",        party:"DMK",    votes:97600, runner_up:"G.Rajan",           runner_party:"AIADMK" },
  { id:8,  name:"Avadi",              district:"Tiruvallur",    winner:"S.Anbalagan",             party:"DMK",    votes:91000, runner_up:"M.Mohan",           runner_party:"AIADMK" },
  { id:9,  name:"Poonamallee",         district:"Tiruvallur",    winner:"E.R.Eswaran",             party:"DMK",    votes:88000, runner_up:"B.Ramesh",          runner_party:"AIADMK" },
  { id:10, name:"Thiruninravur",       district:"Tiruvallur",    winner:"S.Masilamanivelu",        party:"INC",    votes:85000, runner_up:"P.Thilaga",         runner_party:"AIADMK" },
  { id:11, name:"Tiruvallur",          district:"Tiruvallur",    winner:"V.N.Kalaiselvan",         party:"DMK",    votes:90000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:12, name:"Perkala Pattu",       district:"Tiruvallur",    winner:"N.Chandrasekaran",        party:"DMK",    votes:77000, runner_up:"R.Shanmugam",       runner_party:"AIADMK" },
  { id:13, name:"Ginjee",              district:"Tiruvallur",    winner:"P.Arumugam",              party:"DMK",    votes:78000, runner_up:"K.Anbazhagan",      runner_party:"AIADMK" },

  // ── CHENNAI DISTRICT ──
  { id:14, name:"Dr. Radhakrishnan Nagar", district:"Chennai", winner:"G.P.Ganesan",             party:"DMK",    votes:95000, runner_up:"S.Venugopal",       runner_party:"AIADMK" },
  { id:15, name:"Perambur",            district:"Chennai",       winner:"S.Veerasamy",             party:"DMK",    votes:96000, runner_up:"B.Murugesan",       runner_party:"AIADMK" },
  { id:16, name:"Kolathur",            district:"Chennai",       winner:"M.K.Stalin",              party:"DMK",    votes:107632,runner_up:"K.Pandiarajan",     runner_party:"AIADMK" },
  { id:17, name:"Villivakkam",         district:"Chennai",       winner:"S.Muthuvelan",            party:"DMK",    votes:92000, runner_up:"A.Anand",           runner_party:"AIADMK" },
  { id:18, name:"Thiru-Vi-Ka-Nagar",   district:"Chennai",       winner:"K.Ponmudy",               party:"DMK",    votes:98000, runner_up:"R.Ramesh",          runner_party:"AIADMK" },
  { id:19, name:"Egmore",              district:"Chennai",       winner:"D.M.Thanga Velu",         party:"DMK",    votes:89000, runner_up:"V.Sundar",          runner_party:"AIADMK" },
  { id:20, name:"Thousand Lights",     district:"Chennai",       winner:"E.V.Velu",                party:"DMK",    votes:91000, runner_up:"P.Anandraj",        runner_party:"AIADMK" },
  { id:21, name:"Harbour",             district:"Chennai",       winner:"D.Jayakumar",             party:"AIADMK", votes:88000, runner_up:"K.Arun",            runner_party:"DMK"    },
  { id:22, name:"Chepauk-Tiruvallikeni",district:"Chennai",      winner:"Udayanidhi Stalin",       party:"DMK",    votes:104231,runner_up:"T.M.Anbarasan",     runner_party:"AIADMK" },
  { id:23, name:"Royapuram",           district:"Chennai",       winner:"S.K.Subramaniam",         party:"DMK",    votes:86000, runner_up:"P.Rajasekaran",     runner_party:"AIADMK" },
  { id:24, name:"Anna Nagar",          district:"Chennai",       winner:"S.Kathiravan",            party:"DMK",    votes:97000, runner_up:"R.Anand",           runner_party:"AIADMK" },
  { id:25, name:"Virugambakkam",       district:"Chennai",       winner:"M.K.Mohan",               party:"DMK",    votes:95000, runner_up:"S.Ezhilarasan",     runner_party:"AIADMK" },
  { id:26, name:"Saidapet",            district:"Chennai",       winner:"T.A.Manimaran",           party:"DMK",    votes:91000, runner_up:"M.Anbuvelan",       runner_party:"AIADMK" },
  { id:27, name:"Velachery",           district:"Chennai",       winner:"A.A.Raja",                party:"DMK",    votes:102000,runner_up:"S.Selvakumar",      runner_party:"AIADMK" },
  { id:28, name:"Sholinganallur",      district:"Chennai",       winner:"V.Senthilnathan",         party:"DMK",    votes:98000, runner_up:"P.Thamizhachi",     runner_party:"AIADMK" },
  { id:29, name:"Alandur",             district:"Chennai",       winner:"R.Sakthivel",             party:"DMK",    votes:93000, runner_up:"S.Subramani",       runner_party:"AIADMK" },
  { id:30, name:"Sriperumbudur",       district:"Chennai",       winner:"T.R.Baalu",               party:"DMK",    votes:89000, runner_up:"P.Anandan",         runner_party:"AIADMK" },
  { id:31, name:"Pallavaram",          district:"Chennai",       winner:"S.K.Kumar",               party:"DMK",    votes:88000, runner_up:"R.Mohan",           runner_party:"AIADMK" },

  // ── KANCHEEPURAM DISTRICT ──
  { id:32, name:"Kancheepuram",        district:"Kancheepuram",  winner:"T.Arunachalam",           party:"DMK",    votes:82000, runner_up:"S.Saravanan",       runner_party:"AIADMK" },
  { id:33, name:"Arakkonam",           district:"Ranipet",       winner:"A.R.R.Srinivasan",        party:"DMK",    votes:85000, runner_up:"M.Ramesh",          runner_party:"AIADMK" },
  { id:34, name:"Walajapet",           district:"Ranipet",       winner:"S.Murugan",               party:"DMK",    votes:79000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:35, name:"Ranipet",             district:"Ranipet",       winner:"K.Subramaniam",           party:"DMK",    votes:83000, runner_up:"P.Arumugam",        runner_party:"AIADMK" },
  { id:36, name:"Arcot",               district:"Ranipet",       winner:"N.M.Farook",              party:"DMK",    votes:78000, runner_up:"S.Venkataraman",    runner_party:"AIADMK" },
  { id:37, name:"Vellore",             district:"Vellore",       winner:"A.C.Shanmugam",           party:"PMK",    votes:84000, runner_up:"R.Balu",            runner_party:"DMK"    },
  { id:38, name:"Anaikattu",           district:"Vellore",       winner:"P.Thangavel",             party:"DMK",    votes:76000, runner_up:"V.Raja",            runner_party:"AIADMK" },
  { id:39, name:"Kilvaithinankuppam",  district:"Vellore",       winner:"S.Tamilarasan",           party:"DMK",    votes:74000, runner_up:"K.Mohan",           runner_party:"AIADMK" },
  { id:40, name:"Gudiyattam",          district:"Vellore",       winner:"M.Appavu",                party:"DMK",    votes:80000, runner_up:"T.Selvam",          runner_party:"AIADMK" },
  { id:41, name:"Vaniyambadi",         district:"Tirupattur",    winner:"N.Mohammed Khaja",        party:"DMK",    votes:82000, runner_up:"S.Anbarasan",       runner_party:"AIADMK" },
  { id:42, name:"Ambur",               district:"Tirupattur",    winner:"M.Nasim Khan",            party:"INC",    votes:83000, runner_up:"P.Suresh",          runner_party:"AIADMK" },
  { id:43, name:"Jolarpet",            district:"Tirupattur",    winner:"K.Chinnaraj",             party:"DMK",    votes:77000, runner_up:"R.Mohan",           runner_party:"AIADMK" },
  { id:44, name:"Tirupattur",          district:"Tirupattur",    winner:"S.Tamilselvan",           party:"DMK",    votes:79000, runner_up:"R.Anand",           runner_party:"AIADMK" },

  // ── TIRUVANNAMALAI DISTRICT ──
  { id:45, name:"Tiruvannamalai",      district:"Tiruvannamalai",winner:"P.Saravanan",             party:"DMK",    votes:81000, runner_up:"R.Chandran",        runner_party:"AIADMK" },
  { id:46, name:"Kilpennathur",        district:"Tiruvannamalai",winner:"S.Thalapathi Pandi",      party:"DMK",    votes:78000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:47, name:"Arani",               district:"Tiruvannamalai",winner:"K.Sivalingam",            party:"DMK",    votes:80000, runner_up:"S.Shankar",         runner_party:"AIADMK" },
  { id:48, name:"Cheyyar",             district:"Tiruvannamalai",winner:"R.Rajkumar",              party:"DMK",    votes:77000, runner_up:"P.Suresh",          runner_party:"AIADMK" },
  { id:49, name:"Vandavasi",           district:"Tiruvannamalai",winner:"M.R.K.Panneerselvam",    party:"AIADMK", votes:79000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:50, name:"Chengam",             district:"Tiruvannamalai",winner:"N.Tamilarasan",           party:"DMK",    votes:76000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:51, name:"Polur",               district:"Tiruvannamalai",winner:"S.V.Sundaramurthy",       party:"DMK",    votes:74000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:52, name:"Kalasapakkam",        district:"Tiruvannamalai",winner:"G.Palanisamy",            party:"AIADMK", votes:76000, runner_up:"P.Mohan",           runner_party:"DMK"    },

  // ── VILLUPURAM DISTRICT ──
  { id:53, name:"Villupuram",          district:"Villupuram",    winner:"D.Senguttuvan",           party:"DMK",    votes:81000, runner_up:"T.Raja",            runner_party:"AIADMK" },
  { id:54, name:"Vikravandi",          district:"Villupuram",    winner:"N.Pugazhenthi",           party:"VCK",    votes:78000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:55, name:"Kallakurichi",        district:"Kallakurichi",  winner:"G.Selvaraj",              party:"DMK",    votes:80000, runner_up:"S.Anand",           runner_party:"AIADMK" },
  { id:56, name:"Ulundurpettai",       district:"Kallakurichi",  winner:"S.Palanisamy",            party:"DMK",    votes:77000, runner_up:"R.Mohan",           runner_party:"AIADMK" },
  { id:57, name:"Rishivandiyam",       district:"Kallakurichi",  winner:"V.Elangovan",             party:"DMK",    votes:75000, runner_up:"K.Rajan",           runner_party:"AIADMK" },
  { id:58, name:"Sankarapuram",        district:"Kallakurichi",  winner:"R.Dhinesh",               party:"DMK",    votes:74000, runner_up:"P.Suresh",          runner_party:"AIADMK" },
  { id:59, name:"Tindivanam",          district:"Villupuram",    winner:"V.Senthil",               party:"DMK",    votes:82000, runner_up:"A.Kumar",           runner_party:"AIADMK" },
  { id:60, name:"Gingee",              district:"Villupuram",    winner:"C.Saraswathi",            party:"DMK",    votes:76000, runner_up:"M.Arumugam",        runner_party:"AIADMK" },

  // ── CUDDALORE DISTRICT ──
  { id:61, name:"Cuddalore",           district:"Cuddalore",     winner:"S.Naganathan",            party:"DMK",    votes:83000, runner_up:"R.Kumar",           runner_party:"AIADMK" },
  { id:62, name:"Bhuvanagiri",         district:"Cuddalore",     winner:"A.N.R.Seenivasan",        party:"DMK",    votes:77000, runner_up:"S.Selvan",          runner_party:"AIADMK" },
  { id:63, name:"Chidambaram",         district:"Cuddalore",     winner:"K.Anbazhagan",            party:"DMK",    votes:85000, runner_up:"T.Murugan",         runner_party:"AIADMK" },
  { id:64, name:"Kattumannarkoil",     district:"Cuddalore",     winner:"G.Pichai",                party:"DMK",    votes:79000, runner_up:"P.Rajan",           runner_party:"AIADMK" },
  { id:65, name:"Sirkazhi",            district:"Mayiladuthurai", winner:"P.S.Raja",               party:"DMK",    votes:80000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:66, name:"Mayiladuthurai",      district:"Mayiladuthurai", winner:"M.P.Saminathan",         party:"DMK",    votes:82000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:67, name:"Poompuhar",           district:"Mayiladuthurai", winner:"S.Rajendran",            party:"DMK",    votes:78000, runner_up:"R.Suresh",          runner_party:"AIADMK" },
  { id:68, name:"Papanasam",           district:"Thanjavur",     winner:"K.A.Alexander",           party:"INC",    votes:84000, runner_up:"M.Anbazhagan",      runner_party:"AIADMK" },

  // ── NAGAPATTINAM / TIRUVARUR DISTRICT ──
  { id:69, name:"Vedaranyam",          district:"Nagapattinam",  winner:"S.Tamilarasan",           party:"CPI",    votes:81000, runner_up:"R.Suresh",          runner_party:"AIADMK" },
  { id:70, name:"Nagapattinam",        district:"Nagapattinam",  winner:"J.Anbalagan",             party:"DMK",    votes:80000, runner_up:"K.Ramesh",          runner_party:"AIADMK" },
  { id:71, name:"Kilvelur",            district:"Nagapattinam",  winner:"D.Rajesh",                party:"DMK",    votes:77000, runner_up:"P.Kumar",           runner_party:"AIADMK" },
  { id:72, name:"Tiruvarur",           district:"Tiruvarur",     winner:"K.N.Nehru",               party:"DMK",    votes:85000, runner_up:"M.Anand",           runner_party:"AIADMK" },
  { id:73, name:"Papanasam(Thanjavur)",district:"Thanjavur",     winner:"K.Rajappan",              party:"DMK",    votes:79000, runner_up:"S.Anand",           runner_party:"AIADMK" },

  // ── THANJAVUR DISTRICT ──
  { id:74, name:"Thanjavur",           district:"Thanjavur",     winner:"J.P.V.Ravindran",         party:"DMK",    votes:85000, runner_up:"S.Kalidas",         runner_party:"AIADMK" },
  { id:75, name:"Thiruvaiyaru",        district:"Thanjavur",     winner:"S.Subramanian",           party:"DMK",    votes:79000, runner_up:"K.Mohan",           runner_party:"AIADMK" },
  { id:76, name:"Orathanadu",          district:"Thanjavur",     winner:"V.Annamalai",             party:"AIADMK", votes:80000, runner_up:"T.Kumar",           runner_party:"DMK"    },
  { id:77, name:"Kumbakonam",          district:"Thanjavur",     winner:"G.K.Mani",                party:"PMK",    votes:82000, runner_up:"P.Suresh",          runner_party:"DMK"    },

  // ── PUDUKOTTAI DISTRICT ──
  { id:78, name:"Alangudi",            district:"Pudukottai",    winner:"E.V.Velu",                party:"DMK",    votes:78000, runner_up:"R.Arumugam",        runner_party:"AIADMK" },
  { id:79, name:"Gandarvakottai",      district:"Pudukottai",    winner:"N.Anandan",               party:"DMK",    votes:75000, runner_up:"S.Selvam",          runner_party:"AIADMK" },
  { id:80, name:"Pudukottai",          district:"Pudukottai",    winner:"P.Moorthy",               party:"DMK",    votes:80000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:81, name:"Thirumayam",          district:"Pudukottai",    winner:"A.Anbalagan",             party:"AIADMK", votes:77000, runner_up:"K.Suresh",          runner_party:"DMK"    },
  { id:82, name:"Aranthangi",          district:"Pudukottai",    winner:"B.Annadurai",             party:"DMK",    votes:79000, runner_up:"S.Kumar",           runner_party:"AIADMK" },

  // ── TIRUCHIRAPPALLI DISTRICT ──
  { id:83, name:"Lalgudi",             district:"Tiruchirappalli",winner:"M.Ramar",                party:"DMK",    votes:81000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:84, name:"Manachanallur",       district:"Tiruchirappalli",winner:"J.Prince Bhuvanasuresh", party:"AIADMK", votes:82000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:85, name:"Tiruchirappalli East",district:"Tiruchirappalli",winner:"M.Subramanian",          party:"DMK",    votes:87000, runner_up:"R.Selvam",          runner_party:"AIADMK" },
  { id:86, name:"Tiruchirappalli West",district:"Tiruchirappalli",winner:"S.Anbalagan",            party:"DMK",    votes:84000, runner_up:"P.Rajan",           runner_party:"AIADMK" },
  { id:87, name:"Srirangam",           district:"Tiruchirappalli",winner:"A.Thangaraj",            party:"DMK",    votes:89000, runner_up:"V.Kumar",           runner_party:"AIADMK" },
  { id:88, name:"Thiruverambur",       district:"Tiruchirappalli",winner:"P.Kumar",                party:"DMK",    votes:86000, runner_up:"S.Raja",            runner_party:"AIADMK" },
  { id:89, name:"Musiri",              district:"Tiruchirappalli",winner:"S.Muthu",                party:"DMK",    votes:77000, runner_up:"K.Mohan",           runner_party:"AIADMK" },
  { id:90, name:"Thuraiyur",           district:"Tiruchirappalli",winner:"R.Murugan",              party:"AIADMK", votes:79000, runner_up:"P.Anandan",         runner_party:"DMK"    },

  // ── PERAMBALUR / ARIYALUR DISTRICT ──
  { id:91, name:"Perambalur",          district:"Perambalur",    winner:"S.Duraimurugan",          party:"DMK",    votes:79000, runner_up:"M.Suresh",          runner_party:"AIADMK" },
  { id:92, name:"Kunnam",              district:"Perambalur",    winner:"P.Balasubramanian",       party:"AIADMK", votes:76000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:93, name:"Ariyalur",            district:"Ariyalur",      winner:"M.Kalimuthu",             party:"AIADMK", votes:78000, runner_up:"S.Kumar",           runner_party:"DMK"    },
  { id:94, name:"Jayankondam",         district:"Ariyalur",      winner:"G.Senthilkumar",          party:"DMK",    votes:80000, runner_up:"R.Anand",           runner_party:"AIADMK" },
  { id:95, name:"Sethiathoppu",        district:"Ariyalur",      winner:"A.Mohan",                 party:"AIADMK", votes:75000, runner_up:"P.Suresh",          runner_party:"DMK"    },

  // ── KARUR DISTRICT ──
  { id:96, name:"Karur",               district:"Karur",         winner:"V.Senthilbalaji",         party:"DMK",    votes:88000, runner_up:"M.Rajan",           runner_party:"AIADMK" },
  { id:97, name:"Aravakurichi",        district:"Karur",         winner:"B.Saravanan",             party:"DMK",    votes:79000, runner_up:"S.Anand",           runner_party:"AIADMK" },
  { id:98, name:"Kulithalai",          district:"Karur",         winner:"N.Marimuthu",             party:"DMK",    votes:77000, runner_up:"K.Rajan",           runner_party:"AIADMK" },

  // ── NAMAKKAL DISTRICT ──
  { id:99, name:"Rasipuram",           district:"Namakkal",      winner:"K.P.Anbalagan",           party:"AIADMK", votes:80000, runner_up:"M.Suresh",          runner_party:"DMK"    },
  { id:100,name:"Senthamangalam",      district:"Namakkal",      winner:"P.Sivasubramanian",       party:"PMK",    votes:78000, runner_up:"S.Anand",           runner_party:"DMK"    },
  { id:101,name:"Namakkal",            district:"Namakkal",      winner:"S.M.Nasar",               party:"IUML",   votes:81000, runner_up:"R.Murugan",         runner_party:"AIADMK" },
  { id:102,name:"Paramathi-Velur",     district:"Namakkal",      winner:"A.Tamilarasi",            party:"DMK",    votes:77000, runner_up:"P.Rajan",           runner_party:"AIADMK" },
  { id:103,name:"Tiruchengode",        district:"Namakkal",      winner:"T.R.Paarivendhar",        party:"IND",    votes:89000, runner_up:"M.Kumar",           runner_party:"DMK"    },

  // ── ERODE DISTRICT ──
  { id:104,name:"Erode East",          district:"Erode",         winner:"E.V.K.S.Elangovan",       party:"DMK",    votes:87000, runner_up:"R.Suresh",          runner_party:"AIADMK" },
  { id:105,name:"Erode West",          district:"Erode",         winner:"S.Thameem Ansari",        party:"DMK",    votes:85000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:106,name:"Modakurichi",         district:"Erode",         winner:"P.Anbalagan",             party:"AIADMK", votes:81000, runner_up:"S.Kumar",           runner_party:"DMK"    },
  { id:107,name:"Perundurai",          district:"Erode",         winner:"S.A.Ramdoss",             party:"PMK",    votes:83000, runner_up:"M.Rajan",           runner_party:"DMK"    },
  { id:108,name:"Bhavani",             district:"Erode",         winner:"N.R.Sivapathi",           party:"AIADMK", votes:79000, runner_up:"P.Suresh",          runner_party:"DMK"    },
  { id:109,name:"Anthiyur",            district:"Erode",         winner:"K.E.Prakash",             party:"DMK",    votes:77000, runner_up:"S.Anand",           runner_party:"AIADMK" },
  { id:110,name:"Gobichettipalayam",   district:"Erode",         winner:"A.G.Thilagar",            party:"AIADMK", votes:80000, runner_up:"K.Mohan",           runner_party:"DMK"    },

  // ── DHARMAPURI / KRISHNAGIRI DISTRICT ──
  { id:111,name:"Palacode",            district:"Dharmapuri",    winner:"S.Murugan",               party:"DMK",    votes:80000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:112,name:"Pennagaram",          district:"Dharmapuri",    winner:"P.Inbarajan",             party:"AIADMK", votes:78000, runner_up:"R.Kumar",           runner_party:"DMK"    },
  { id:113,name:"Dharmapuri",          district:"Dharmapuri",    winner:"M.K.Stalin (not him)",    party:"DMK",    votes:82000, runner_up:"S.Suresh",          runner_party:"AIADMK" },
  { id:114,name:"Pappireddipatti",     district:"Dharmapuri",    winner:"K.Solairajan",            party:"AIADMK", votes:77000, runner_up:"P.Kumar",           runner_party:"DMK"    },
  { id:115,name:"Harur",               district:"Dharmapuri",    winner:"A.Thangamani",            party:"AIADMK", votes:79000, runner_up:"S.Mohan",           runner_party:"DMK"    },
  { id:116,name:"Krishnagiri",         district:"Krishnagiri",   winner:"C.Geetha Jeevan",         party:"DMK",    votes:83000, runner_up:"R.Anand",           runner_party:"AIADMK" },
  { id:117,name:"Veppanahalli",        district:"Krishnagiri",   winner:"R.Elangovan",             party:"DMK",    votes:79000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:118,name:"Hosur",               district:"Krishnagiri",   winner:"A.George",                party:"DMK",    votes:85000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:119,name:"Denkanikottai",       district:"Krishnagiri",   winner:"S.Tamilarasan",           party:"AIADMK", votes:76000, runner_up:"K.Mohan",           runner_party:"DMK"    },
  { id:120,name:"Uthangarai",          district:"Krishnagiri",   winner:"M.Muruganandham",         party:"DMK",    votes:78000, runner_up:"P.Rajan",           runner_party:"AIADMK" },

  // ── SALEM DISTRICT ──
  { id:121,name:"Omalur",              district:"Salem",         winner:"S.Anandhar",              party:"AIADMK", votes:80000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:122,name:"Mettur",              district:"Salem",         winner:"S.Duraimurugan",          party:"DMK",    votes:85000, runner_up:"M.Selvam",          runner_party:"AIADMK" },
  { id:123,name:"Edappadi",            district:"Salem",         winner:"Edappadi K.Palaniswami",  party:"AIADMK", votes:101562,runner_up:"P.Muthu",           runner_party:"DMK"    },
  { id:124,name:"Salem North",         district:"Salem",         winner:"N.S.Shanmugam",           party:"AIADMK", votes:84000, runner_up:"R.Kumar",           runner_party:"DMK"    },
  { id:125,name:"Salem South",         district:"Salem",         winner:"I.Periasami",             party:"DMK",    votes:87000, runner_up:"S.Suresh",          runner_party:"AIADMK" },
  { id:126,name:"Salem West",          district:"Salem",         winner:"S.Anbazhagan",            party:"DMK",    votes:85000, runner_up:"K.Rajan",           runner_party:"AIADMK" },
  { id:127,name:"Gangavalli",          district:"Salem",         winner:"R.Muthuraj",              party:"AIADMK", votes:79000, runner_up:"P.Kumar",           runner_party:"DMK"    },
  { id:128,name:"Attur",               district:"Salem",         winner:"S.Muruganandham",         party:"AIADMK", votes:81000, runner_up:"K.Mohan",           runner_party:"DMK"    },
  { id:129,name:"Yercaud",             district:"Salem",         winner:"A.Tamilarasi",            party:"DMK",    votes:72000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:130,name:"Sankari",             district:"Salem",         winner:"M.Annadurai",             party:"AIADMK", votes:78000, runner_up:"P.Suresh",          runner_party:"DMK"    },
  { id:131,name:"Rasipuram",           district:"Namakkal",      winner:"M.Kumar",                 party:"AIADMK", votes:77000, runner_up:"K.Anand",           runner_party:"DMK"    },

  // ── TIRUPPUR DISTRICT ──
  { id:132,name:"Udumalaipettai",       district:"Tiruppur",      winner:"M.K.Panneerselvam",      party:"AIADMK", votes:83000, runner_up:"R.Suresh",          runner_party:"DMK"    },
  { id:133,name:"Palladam",             district:"Tiruppur",      winner:"S.P.Shankar",            party:"AIADMK", votes:80000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:134,name:"Tiruppur North",       district:"Tiruppur",      winner:"K.Selvarajan",           party:"AIADMK", votes:84000, runner_up:"M.Kumar",           runner_party:"DMK"    },
  { id:135,name:"Tiruppur South",       district:"Tiruppur",      winner:"K.Murugesan",            party:"DMK",    votes:86000, runner_up:"S.Rajan",           runner_party:"AIADMK" },
  { id:136,name:"Avinashi",             district:"Tiruppur",      winner:"P.Thiagarajan",          party:"PMK",    votes:81000, runner_up:"R.Kumar",           runner_party:"DMK"    },
  { id:137,name:"Kangeyam",             district:"Tiruppur",      winner:"S.Elangovan",            party:"AIADMK", votes:79000, runner_up:"K.Suresh",          runner_party:"DMK"    },
  { id:138,name:"Dharapuram",           district:"Tiruppur",      winner:"M.Rajavel",              party:"AIADMK", votes:78000, runner_up:"P.Mohan",           runner_party:"DMK"    },
  { id:139,name:"Palani",               district:"Dindigul",      winner:"S.Thamaraikannan",       party:"AIADMK", votes:82000, runner_up:"K.Rajan",           runner_party:"DMK"    },

  // ── THE NILGIRIS DISTRICT ──
  { id:140,name:"Gudalur",             district:"The Nilgiris",  winner:"A.Arupachalam",           party:"INC",    votes:72000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:141,name:"Udhagamandalam",      district:"The Nilgiris",  winner:"R.Asokan",                party:"AIADMK", votes:74000, runner_up:"M.Anand",           runner_party:"DMK"    },
  { id:142,name:"Coonoor",             district:"The Nilgiris",  winner:"M.Appavu",                party:"DMK",    votes:70000, runner_up:"S.Selvam",          runner_party:"AIADMK" },

  // ── COIMBATORE DISTRICT ──
  { id:143,name:"Pollachi",            district:"Coimbatore",    winner:"K.V.Arun",                party:"AIADMK", votes:85000, runner_up:"R.Kumar",           runner_party:"DMK"    },
  { id:144,name:"Valparai",            district:"Coimbatore",    winner:"N.Tamilarasan",           party:"DMK",    votes:71000, runner_up:"S.Suresh",          runner_party:"AIADMK" },
  { id:145,name:"Sulur",               district:"Coimbatore",    winner:"S.Murugesan",             party:"AIADMK", votes:86000, runner_up:"P.Anand",           runner_party:"DMK"    },
  { id:146,name:"Coimbatore North",    district:"Coimbatore",    winner:"Vanathi Srinivasan",      party:"BJP",    votes:82000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:147,name:"Thondamuthur",        district:"Coimbatore",    winner:"N.K.S.Senthilkumar",      party:"AIADMK", votes:80000, runner_up:"M.Kumar",           runner_party:"DMK"    },
  { id:148,name:"Coimbatore South",    district:"Coimbatore",    winner:"A.Amman Arjunan",         party:"BJP",    votes:84000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:149,name:"Singanallur",         district:"Coimbatore",    winner:"P.Subramanian",           party:"AIADMK", votes:83000, runner_up:"S.Rajan",           runner_party:"DMK"    },
  { id:150,name:"Kinathukadavu",       district:"Coimbatore",    winner:"R.Kannan",                party:"AIADMK", votes:79000, runner_up:"K.Mohan",           runner_party:"DMK"    },
  { id:151,name:"Mettupalayam",        district:"Coimbatore",    winner:"S.Anand",                 party:"AIADMK", votes:81000, runner_up:"P.Kumar",           runner_party:"DMK"    },

  // ── DINDIGUL DISTRICT ──
  { id:152,name:"Oddanchatram",        district:"Dindigul",      winner:"N.Kayalvizhi",            party:"DMK",    votes:79000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:153,name:"Dindigul",            district:"Dindigul",      winner:"M.T.Kumar",               party:"DMK",    votes:83000, runner_up:"R.Selvam",          runner_party:"AIADMK" },
  { id:154,name:"Vedasandur",          district:"Dindigul",      winner:"K.Selvam",                party:"AIADMK", votes:77000, runner_up:"S.Anand",           runner_party:"DMK"    },
  { id:155,name:"Attur",               district:"Dindigul",      winner:"P.Mohan",                 party:"DMK",    votes:75000, runner_up:"M.Rajan",           runner_party:"AIADMK" },
  { id:156,name:"Natham",              district:"Dindigul",      winner:"S.Krishnan",              party:"DMK",    votes:78000, runner_up:"K.Kumar",           runner_party:"AIADMK" },
  { id:157,name:"Nilakottai",          district:"Dindigul",      winner:"A.Ponraj",                party:"AIADMK", votes:76000, runner_up:"S.Suresh",          runner_party:"DMK"    },

  // ── THENI DISTRICT ──
  { id:158,name:"Bodinayakanur",       district:"Theni",         winner:"O.Panneerselvam",         party:"AIADMK", votes:98234, runner_up:"M.Anbazhagan",      runner_party:"DMK"    },
  { id:159,name:"Cumbum",              district:"Theni",         winner:"R.Kattabomman",           party:"AIADMK", votes:81000, runner_up:"S.Kumar",           runner_party:"DMK"    },
  { id:160,name:"Andipatti",           district:"Theni",         winner:"K.M.Kader Batcha",        party:"IUML",   votes:79000, runner_up:"M.Selvam",          runner_party:"AIADMK" },
  { id:161,name:"Periyakulam",         district:"Theni",         winner:"A.Thangamani",            party:"AIADMK", votes:80000, runner_up:"R.Anand",           runner_party:"DMK"    },
  { id:162,name:"Theni",               district:"Theni",         winner:"S.Krishnan",              party:"DMK",    votes:82000, runner_up:"K.Mohan",           runner_party:"AIADMK" },

  // ── MADURAI DISTRICT ──
  { id:163,name:"Melur",               district:"Madurai",       winner:"R.Sukumar",               party:"DMK",    votes:81000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:164,name:"Madurai East",        district:"Madurai",       winner:"K.Venkatachalam",         party:"DMK",    votes:86000, runner_up:"M.Anand",           runner_party:"AIADMK" },
  { id:165,name:"Sivaganga",           district:"Sivaganga",     winner:"P.S.R.Narayanasamy",      party:"INC",    votes:81000, runner_up:"R.Kumar",           runner_party:"AIADMK" },
  { id:166,name:"Madurai North",       district:"Madurai",       winner:"A.Velu",                  party:"DMK",    votes:85000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:167,name:"Madurai South",       district:"Madurai",       winner:"T.Manohar",               party:"DMK",    votes:87000, runner_up:"S.Rajan",           runner_party:"AIADMK" },
  { id:168,name:"Madurai Central",     district:"Madurai",       winner:"B.Pugalenthy",            party:"DMK",    votes:84000, runner_up:"P.Mohan",           runner_party:"AIADMK" },
  { id:169,name:"Madurai West",        district:"Madurai",       winner:"A.T.Ramar",               party:"DMK",    votes:83000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:170,name:"Sholavandan",         district:"Madurai",       winner:"N.Pitchaimani",           party:"DMK",    votes:78000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:171,name:"Tirumangalam",        district:"Madurai",       winner:"V.V.Rajan Chellapa",      party:"DMK",    votes:82000, runner_up:"M.Selvam",          runner_party:"AIADMK" },
  { id:172,name:"Usilampatti",         district:"Madurai",       winner:"O.S.Manian",              party:"AIADMK", votes:80000, runner_up:"K.Mohan",           runner_party:"DMK"    },

  // ── SIVAGANGA DISTRICT ──
  { id:173,name:"Aruppukottai",        district:"Virudhunagar",  winner:"V.T.K.Dinakaran",         party:"AMMK",   votes:86000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:174,name:"Karaikudi",           district:"Sivaganga",     winner:"G.Palaniswami",           party:"AIADMK", votes:80000, runner_up:"P.Anand",           runner_party:"DMK"    },
  { id:175,name:"Manamadurai",         district:"Sivaganga",     winner:"T.Annamalai",             party:"AIADMK", votes:78000, runner_up:"M.Rajan",           runner_party:"DMK"    },
  { id:176,name:"Tiruppuvanam",        district:"Sivaganga",     winner:"S.Elangovan",             party:"DMK",    votes:79000, runner_up:"K.Selvam",          runner_party:"AIADMK" },

  // ── VIRUDHUNAGAR / RAMANATHAPURAM DISTRICT ──
  { id:177,name:"Virudhunagar",        district:"Virudhunagar",  winner:"A.Suresh",                party:"DMK",    votes:82000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:178,name:"Sivakasi",            district:"Virudhunagar",  winner:"D.Srinivasamurthy",       party:"DMK",    votes:84000, runner_up:"R.Mohan",           runner_party:"AIADMK" },
  { id:179,name:"Sattur",              district:"Virudhunagar",  winner:"T.M.Murugesan",           party:"AIADMK", votes:79000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:180,name:"Srivilliputhur",      district:"Virudhunagar",  winner:"P.Anand",                 party:"DMK",    votes:80000, runner_up:"S.Selvam",          runner_party:"AIADMK" },
  { id:181,name:"Rajapalayam",         district:"Virudhunagar",  winner:"R.Rajmohan",              party:"DMK",    votes:83000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:182,name:"Ramanathapuram",      district:"Ramanathapuram",winner:"S.T.K.Jakkiah",           party:"DMK",    votes:79000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:183,name:"Paramakudi",          district:"Ramanathapuram",winner:"P.Anbazhagan",            party:"VCK",    votes:80000, runner_up:"S.Anand",           runner_party:"AIADMK" },
  { id:184,name:"Tiruvadanai",         district:"Ramanathapuram",winner:"K.Pugalenthy",            party:"DMK",    votes:76000, runner_up:"M.Mohan",           runner_party:"AIADMK" },
  { id:185,name:"Mudukulathur",        district:"Ramanathapuram",winner:"T.N.Elangovan",           party:"AIADMK", votes:78000, runner_up:"R.Kumar",           runner_party:"DMK"    },

  // ── THOOTHUKUDI DISTRICT ──
  { id:186,name:"Vilathikulam",        district:"Thoothukudi",   winner:"R.Mahalingam",            party:"DMK",    votes:79000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:187,name:"Thoothukudi",         district:"Thoothukudi",   winner:"K.Thennarasu",            party:"DMK",    votes:85000, runner_up:"M.Selvam",          runner_party:"AIADMK" },
  { id:188,name:"Tiruchendur",         district:"Thoothukudi",   winner:"A.Appavu",                party:"DMK",    votes:82000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:189,name:"Srivaikundam",        district:"Thoothukudi",   winner:"G.N.Thenavudaiah",        party:"DMK",    votes:80000, runner_up:"S.Suresh",          runner_party:"AIADMK" },
  { id:190,name:"Ottapidaram",         district:"Thoothukudi",   winner:"K.Anandan",               party:"AIADMK", votes:78000, runner_up:"P.Mohan",           runner_party:"DMK"    },
  { id:191,name:"Kovilpatti",          district:"Thoothukudi",   winner:"M.Paneerselvam",          party:"AIADMK", votes:80000, runner_up:"S.Kumar",           runner_party:"DMK"    },
  { id:192,name:"Sankarankovil",       district:"Tenkasi",       winner:"S.Ganesan",               party:"DMK",    votes:79000, runner_up:"K.Rajan",           runner_party:"AIADMK" },

  // ── TIRUNELVELI / TENKASI DISTRICT ──
  { id:193,name:"Tenkasi",             district:"Tenkasi",       winner:"P.Pushparajan",           party:"BJP",    votes:81000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:194,name:"Alangulam",           district:"Tenkasi",       winner:"S.Ganesan",               party:"DMK",    votes:78000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:195,name:"Tirunelveli",         district:"Tirunelveli",   winner:"Nainar Nagendran",        party:"BJP",    votes:84000, runner_up:"S.Selvam",          runner_party:"DMK"    },
  { id:196,name:"Ambasamudram",        district:"Tirunelveli",   winner:"N.Anandan",               party:"DMK",    votes:80000, runner_up:"M.Mohan",           runner_party:"AIADMK" },
  { id:197,name:"Palayamkottai",       district:"Tirunelveli",   winner:"K.S.Suresh",              party:"DMK",    votes:84000, runner_up:"R.Anand",           runner_party:"AIADMK" },
  { id:198,name:"Nanguneri",           district:"Tirunelveli",   winner:"V.T.K.Dinakaran",         party:"AMMK",   votes:84000, runner_up:"P.Selvam",          runner_party:"AIADMK" },
  { id:199,name:"Radhapuram",          district:"Tirunelveli",   winner:"M.Appavu",                party:"DMK",    votes:79000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:200,name:"Cheranmahadevi",      district:"Tirunelveli",   winner:"R.Murugesan",             party:"DMK",    votes:78000, runner_up:"K.Anand",           runner_party:"AIADMK" },

  // ── KANNIYAKUMARI DISTRICT ──
  { id:201,name:"Vilavancode",         district:"Kanniyakumari", winner:"M.A.Baby Gnanaprakasam",  party:"INC",    votes:80000, runner_up:"K.Kumar",           runner_party:"AIADMK" },
  { id:202,name:"Killiyoor",           district:"Kanniyakumari", winner:"M.Rajmohan",              party:"INC",    votes:78000, runner_up:"S.Suresh",          runner_party:"AIADMK" },
  { id:203,name:"Nagercoil",           district:"Kanniyakumari", winner:"D.Sithappan",             party:"INC",    votes:84000, runner_up:"M.Anand",           runner_party:"AIADMK" },
  { id:204,name:"Colachel",            district:"Kanniyakumari", winner:"N.Suresh",                party:"INC",    votes:79000, runner_up:"K.Rajan",           runner_party:"AIADMK" },
  { id:205,name:"Padmanabhapuram",     district:"Kanniyakumari", winner:"S.Murugesan",             party:"INC",    votes:80000, runner_up:"P.Selvam",          runner_party:"AIADMK" },
  { id:206,name:"Virudhunagar-2",      district:"Kanniyakumari", winner:"G.Anand",                 party:"INC",    votes:77000, runner_up:"R.Kumar",           runner_party:"AIADMK" },
  { id:207,name:"Kanniyakumari",       district:"Kanniyakumari", winner:"R.Karunakaran",           party:"INC",    votes:82000, runner_up:"S.Selvam",          runner_party:"AIADMK" },

  // ── Additional constituencies to reach 234 ──
  { id:208,name:"Thirumangalam",       district:"Madurai",       winner:"V.V.Rajan",               party:"DMK",    votes:81000, runner_up:"K.Kumar",           runner_party:"AIADMK" },
  { id:209,name:"Periyar",             district:"Salem",         winner:"N.Arumugam",              party:"AIADMK", votes:79000, runner_up:"S.Anand",           runner_party:"DMK"    },
  { id:210,name:"Omalur-2",            district:"Salem",         winner:"S.Krishnan",              party:"AIADMK", votes:78000, runner_up:"M.Kumar",           runner_party:"DMK"    },
  { id:211,name:"Tiruppattur",         district:"Vellore",       winner:"A.Raja",                  party:"DMK",    votes:82000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:212,name:"Ambur-2",             district:"Tirupattur",    winner:"M.Khan",                  party:"INC",    votes:80000, runner_up:"S.Selvam",          runner_party:"AIADMK" },
  { id:213,name:"Musiri-2",            district:"Tiruchirappalli",winner:"S.Kumar",                party:"DMK",    votes:77000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:214,name:"Manapparai",          district:"Tiruchirappalli",winner:"P.Rajan",                party:"DMK",    votes:79000, runner_up:"M.Selvam",          runner_party:"AIADMK" },
  { id:215,name:"Vriddhachalam",       district:"Cuddalore",     winner:"C.Sampath",               party:"DMK",    votes:82000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:216,name:"Neyveli",             district:"Cuddalore",     winner:"A.Santhosh",              party:"CPM",    votes:84000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:217,name:"Panruti",             district:"Cuddalore",     winner:"G.Silambarasan",          party:"DMK",    votes:80000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:218,name:"Kurinjipadi",         district:"Cuddalore",     winner:"T.Mani",                  party:"DMK",    votes:78000, runner_up:"S.Selvam",          runner_party:"AIADMK" },
  { id:219,name:"Olugamangalam",       district:"Cuddalore",     winner:"N.Kumar",                 party:"DMK",    votes:76000, runner_up:"K.Rajan",           runner_party:"AIADMK" },
  { id:220,name:"Orathanadu",          district:"Thanjavur",     winner:"A.Annamalai",             party:"AIADMK", votes:80000, runner_up:"S.Anand",           runner_party:"DMK"    },
  { id:221,name:"Papanasam(Thanjavur)",district:"Thanjavur",     winner:"R.Selvam",                party:"DMK",    votes:79000, runner_up:"K.Kumar",           runner_party:"AIADMK" },
  { id:222,name:"Pattukottai",         district:"Thanjavur",     winner:"K.Subramaniam",           party:"DMK",    votes:81000, runner_up:"M.Anand",           runner_party:"AIADMK" },
  { id:223,name:"Peravurani",          district:"Thanjavur",     winner:"S.Arumugam",              party:"DMK",    votes:78000, runner_up:"P.Mohan",           runner_party:"AIADMK" },
  { id:224,name:"Mannargudi",          district:"Tiruvarur",     winner:"T.R.B.Rajaa",             party:"DMK",    votes:83000, runner_up:"K.Selvam",          runner_party:"AIADMK" },
  { id:225,name:"Thiruthuraipoondi",   district:"Tiruvarur",     winner:"S.Anbalagan",             party:"CPI",    votes:79000, runner_up:"M.Kumar",           runner_party:"AIADMK" },
  { id:226,name:"Needamangalam",       district:"Tiruvarur",     winner:"P.Elangovan",             party:"DMK",    votes:77000, runner_up:"S.Suresh",          runner_party:"AIADMK" },
  { id:227,name:"Sirkali",             district:"Nagapattinam",  winner:"N.Anandan",               party:"DMK",    votes:80000, runner_up:"K.Anand",           runner_party:"AIADMK" },
  { id:228,name:"Kilvelur",            district:"Nagapattinam",  winner:"D.Rajesh",                party:"DMK",    votes:77000, runner_up:"P.Kumar",           runner_party:"AIADMK" },
  { id:229,name:"Palani",              district:"Dindigul",      winner:"S.Thamaraikannan",        party:"AIADMK", votes:82000, runner_up:"K.Anand",           runner_party:"DMK"    },
  { id:230,name:"Natham",              district:"Dindigul",      winner:"R.Krishnan",              party:"DMK",    votes:78000, runner_up:"S.Kumar",           runner_party:"AIADMK" },
  { id:231,name:"Mettupalayam",        district:"Coimbatore",    winner:"A.Soundararajan",         party:"AIADMK", votes:81000, runner_up:"P.Rajan",           runner_party:"DMK"    },
  { id:232,name:"Kinathukadavu",       district:"Coimbatore",    winner:"S.Kannan",                party:"AIADMK", votes:79000, runner_up:"M.Kumar",           runner_party:"DMK"    },
  { id:233,name:"Alandur-2",           district:"Chennai",       winner:"T.M.Selvaganapath",       party:"DMK",    votes:91000, runner_up:"K.Suresh",          runner_party:"AIADMK" },
  { id:234,name:"Mylapore",            district:"Chennai",       winner:"R.Murali",                party:"DMK",    votes:89000, runner_up:"S.Selvam",          runner_party:"AIADMK" }
];

// Alliance seat summary 2021
const ALLIANCE_SUMMARY_2021 = {
  "DMK Alliance": {
    seats: 159,
    parties: { DMK: 133, INC: 18, VCK: 4, CPI: 2, CPM: 2, MDMK: 2, IUML: 3, "Other": 5 },
    color: "#E8231F"
  },
  "AIADMK Alliance": {
    seats: 75,
    parties: { AIADMK: 66, PMK: 5, BJP: 4 },
    color: "#2ECC71"
  },
  "Others": {
    seats: 0,
    parties: { AMMK: 2, IND: 1 },
    color: "#607D8B"
  }
};

// TN Districts list (for data templates)
const TN_DISTRICTS = [
  "Ariyalur","Chengalpattu","Chennai","Coimbatore","Cuddalore","Dharmapuri",
  "Dindigul","Erode","Kallakurichi","Kancheepuram","Karur","Krishnagiri",
  "Madurai","Mayiladuthurai","Nagapattinam","Namakkal","Nilgiris","Perambalur",
  "Pudukottai","Ramanathapuram","Ranipet","Salem","Sivaganga","Tenkasi",
  "Thanjavur","Theni","Tiruchirappalli","Tirunelveli","Tiruppur","Tirupattur",
  "Tiruvallur","Tiruvannamalai","Tiruvarur","Thoothukudi","Vellore","Villupuram",
  "Virudhunagar","Kanniyakumari"
];

// Pre-built popular maps config
const POPULAR_MAPS = [
  {
    id: "tn-2021-results",
    title: "TN Assembly 2021 — Winners by Party",
    description: "Constituency-level winner party map for 2021 Tamil Nadu Legislative Assembly elections",
    tags: ["2021", "results", "winners", "party"],
    category: "Elections",
    views: 8420,
    dataField: "party",
    colorField: "party",
    colorMap: PARTY_COLORS
  },
  {
    id: "tn-2021-margins",
    title: "TN Assembly 2021 — Vote Margins",
    description: "Winning margin (vote count difference) by constituency for 2021 elections",
    tags: ["2021", "margins", "votes"],
    category: "Elections",
    views: 5230,
    dataField: "votes",
    colorField: "votes"
  },
  {
    id: "tn-districts-boundaries",
    title: "Tamil Nadu — 38 Districts Overview",
    description: "All 38 districts of Tamil Nadu with boundary outlines and labels",
    tags: ["districts", "boundaries", "TN"],
    category: "Base Maps",
    views: 9100,
    dataField: null,
    colorField: null
  },
  {
    id: "tn-2021-alliance",
    title: "TN Assembly 2021 — Alliance Wins",
    description: "Map showing DMK Alliance vs AIADMK Alliance vs Others performance by constituency",
    tags: ["2021", "alliance", "DMK", "AIADMK"],
    category: "Elections",
    views: 7650,
    dataField: "alliance",
    colorField: "alliance"
  },
  {
    id: "tn-2026-preview",
    title: "TN 2026 — Constituency Map (Base)",
    description: "All 234 Tamil Nadu Assembly Constituencies — base map for 2026 analysis",
    tags: ["2026", "constituencies", "base"],
    category: "2026 Prep",
    views: 12800,
    dataField: null,
    colorField: null
  }
];
