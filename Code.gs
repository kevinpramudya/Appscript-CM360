// ==========================================
// BACKEND: Code.gs (OTT / TRACKING ONLY AUTOMATION)
// Batch Processing + Fix CM360 Error Past Date + API V5 Ready + FULL PUSH API
// ==========================================

// KUNCI KEAMANAN API CM360 (Locked ke 1 Profile)
var MY_PROFILE_ID = "9911796"; 

// --- MEGA MASTER DATA SITE ID (GABUNGAN CPD + OTT) ---
var SITE_MAP_OTT = {
"kompas": { id: 3530914, name: "kompas.com" }, 
"detik": { id: 4854557, name: "Detik.com" },
"tribun": { id: 6724756, name: "Tribunnews" },
"idn": { id: 5042259, name: "IDN Times" },
"kumparan": { id: 6489318, name: "Kumparan ID" },
// -- UPDATE TERBARU (100+ SITES) --
"(dm)facebook": { id: 4976267, name: "(DM) Facebook" },
"123test": { id: 4136157, name: "123test" },
"[display]blis": { id: 5405068, name: "[Display] Blis" },
"[dv360]": { id: 5491658, name: "[DV360]" },
"adaasia": { id: 7004145, name: "ADA Asia" },
"adbro.me": { id: 7308135, name: "Adbro.me" },
"adcolony-mobile": { id: 5076421, name: "AdColony - mobile" },
"adcolony.com": { id: 5910387, name: "adcolony.com" },
"adwords-youtube": { id: 4975982, name: "Adwords - YouTube" },
"adwordsyoutube": { id: 4898890, name: "AdWords YouTube" },
"adwords|gdn": { id: 4964383, name: "ADWORDS | GDN" },
"affle": { id: 5491586, name: "Affle" },
"ambient": { id: 4944532, name: "Ambient" },
"appier": { id: 6069984, name: "Appier" },
"apps.facebook.com": { id: 6836470, name: "apps.facebook.com" },
"aturduit.com": { id: 4895561, name: "Aturduit.com" },
"bidmanager_dfasite_2007320": { id: 4008095, name: "BidManager_DfaSite_2007320" },
"bola.net": { id: 5244545, name: "bola.net" },
"cashtree": { id: 4976264, name: "CashTree" },
"cashtree1": { id: 4965877, name: "CashTree 1" },
"cashtree2": { id: 4976300, name: "CashTree 2" },
"cermati.com": { id: 5134257, name: "Cermati.com" },
"cnbcindonesia": { id: 10308762, name: "CNBC Indonesia" },
"cnnindonesia": { id: 8250825, name: "CNN Indonesia" },
"codm": { id: 6392495, name: "CODM" },
"consumerhuaweiid": { id: 5785023, name: "Consumer Huawei ID" },
"cpxiindonesia": { id: 6074521, name: "CPXi Indonesia" },
"dartsearch:google": { id: 4908286, name: "DART Search : Google" },
"dbmadaasia-281784467-testmikie": { id: 6676028, name: "DBM ada asia -281784467-TEST Mikie" },
"dbmadaasia401135020-test": { id: 6675773, name: "DBM ada asia 401135020-TEST" },
"dbmadparlorapac1073310356-jenius-id(usd)": { id: 4850939, name: "DBM AdParlor APAC 1073310356-Jenius - ID (USD)" },
"dbmtraveloka-276345574-travelokaflight-id": { id: 4006347, name: "DBM Traveloka -276345574-Traveloka Flight - ID" },
"dbmwavemakerindonesia-1417080700-tesaccount": { id: 6079082, name: "DBM Wavemaker Indonesia -1417080700-tes account" },
"dbmwavemakerindonesia-1489458513-wm_idn_wings_group": { id: 6800650, name: "DBM Wavemaker Indonesia -1489458513-WM_IDN_Wings_Group" },
"dbmwavemakerindonesia-1596389658-wm-colgate": { id: 5898962, name: "DBM Wavemaker Indonesia -1596389658-WM - Colgate" },
"dbmwavemakerindonesia-1786702978-wm_greenfields": { id: 7274569, name: "DBM Wavemaker Indonesia -1786702978-WM_Greenfields" },
"dbmwavemakerindonesia-1821933840-wm-glico-pejoy2022": { id: 8413454, name: "DBM Wavemaker Indonesia -1821933840-WM - Glico - Pejoy 2022" },
"dbmwavemakerindonesia-1917135841-wm_idn_djarum_super": { id: 6979550, name: "DBM Wavemaker Indonesia -1917135841-WM_IDN_Djarum_SUPER" },
"dbmwavemakerindonesia-212204056-wm-pockyindonesia-2020": { id: 6089375, name: "DBM Wavemaker Indonesia -212204056-WM - Pocky Indonesia - 2020" },
"dbmwavemakerindonesia-2127945612-tesaccount": { id: 6076661, name: "DBM Wavemaker Indonesia -2127945612-tes account" },
"dbmwavemakerindonesia-260136239-jeniusbtpn": { id: 5493068, name: "DBM Wavemaker Indonesia -260136239-Jenius BTPN" },
"dbmwavemakerindonesia-517992148-glico-pocky": { id: 6430680, name: "DBM Wavemaker Indonesia -517992148-Glico - Pocky" },
"dbmwavemakerindonesia-644238899-wm_idn_djarum_mld": { id: 6948221, name: "DBM Wavemaker Indonesia -644238899-WM_IDN_Djarum_MLD" },
"dbmwavemakerindonesia-738745057-wm_danone_eln_nutrilon": { id: 6062599, name: "DBM Wavemaker Indonesia -738745057-WM_Danone_ELN_Nutrilon" },
"dbmwavemakerindonesia1012133516-wm-colgatescibid": { id: 9726858, name: "DBM Wavemaker Indonesia 1012133516-WM - Colgate Scibid" },
"dbmwavemakerindonesia1107536251-danone_waters_aqua": { id: 6037904, name: "DBM Wavemaker Indonesia 1107536251-Danone_Waters_AQUA" },
"dbmwavemakerindonesia1258937330-wm_danone_waters_vit": { id: 6112265, name: "DBM Wavemaker Indonesia 1258937330-WM_Danone_Waters_VIT" },
"dbmwavemakerindonesia1394722516-wm-manulife": { id: 10224358, name: "DBM Wavemaker Indonesia 1394722516-WM - Manulife" },
"dbmwavemakerindonesia1652603121-wm-perfettivanmelle": { id: 5789270, name: "DBM Wavemaker Indonesia 1652603121-WM - Perfetti Van Melle" },
"dbmwavemakerindonesia1763733341-wm-glico-pejoy": { id: 7286693, name: "DBM Wavemaker Indonesia 1763733341-WM - Glico - Pejoy" },
"dbmwavemakerindonesia1989789547-wm_danone_waters_mizone": { id: 6053626, name: "DBM Wavemaker Indonesia 1989789547-WM_Danone_Waters_Mizone" },
"dbmwavemakerindonesia302829398-glicowings": { id: 5989409, name: "DBM Wavemaker Indonesia 302829398-Glico Wings" },
"dbmwavemakerindonesia743975637-netflixid": { id: 7746257, name: "DBM Wavemaker Indonesia 743975637-Netflix ID" },
"dbmwavemakerindonesia82641299-wm-palmolive": { id: 5894735, name: "DBM Wavemaker Indonesia 82641299-WM - Palmolive" },
"detikadditional-olcon": { id: 6838976, name: "Detik Additional - Olcon" },
"detikwolipop": { id: 4037537, name: "Detik Wolipop" },
"detikwolipop1": { id: 4038888, name: "Detik Wolipop 1" },
"detik.com": { id: 4854557, name: "Detik.com" },
"digitalturbine": { id: 9144145, name: "Digital Turbine" },
"doubleclicksocial:facebook": { id: 7841277, name: "DoubleClick Social: Facebook" },
"doubleclickbidmanager(dbm)": { id: 4878644, name: "DoubleClickBidManager (DBM)" },
"emtek": { id: 6327413, name: "Emtek" },
"eskimi": { id: 6660196, name: "eskimi" },
"eskimi.com": { id: 9143848, name: "eskimi.com" },
"facebook": { id: 4976270, name: "Facebook" },
"facebookads": { id: 4863743, name: "Facebook Ads" },
"facebookid": { id: 3530912, name: "Facebook ID" },
"facebookinc–instagram,llc": { id: 4965583, name: "Facebook Inc – Instagram, LLC" },
"fimela.com": { id: 5244842, name: "fimela.com" },
"forkmedia": { id: 5051594, name: "forkmedia" },
"forkmediaasia": { id: 7013645, name: "Fork Media Asia" },
"freakoutindonesia": { id: 4879849, name: "FreakOut Indonesia" },
"gdpnetwork-id": { id: 6424281, name: "GDP Network - ID" },
"ggwp.id": { id: 6424872, name: "GGWP.id" },
"google-youtube": { id: 3146126, name: "Google - YouTube" },
"googledisplaynetwork": { id: 4877431, name: "Google Display Network" },
"googlesponsoredpromotion": { id: 4909415, name: "Google Sponsored Promotion" },
"grabads": { id: 10314519, name: "Grab Ads" },
"grabadsid": { id: 7233219, name: "Grab Ads ID" },
"grid": { id: 5244839, name: "Grid" },
"higo": { id: 8270067, name: "HIGO" },
"hipwee": { id: 5235681, name: "Hipwee" },
"hooqid": { id: 6028887, name: "HOOQ ID" },
"https://www.bilibili.tv/": { id: 10413919, name: "https://www.bilibili.tv/" },
"hybrid.ai": { id: 8143364, name: "hybrid.ai" },
"hyperlocal": { id: 9671204, name: "Hyperlocal" },
"idigiline": { id: 4964380, name: "Idigiline" },
"idntimes": { id: 5042259, name: "IDN Times" },
"iflix-id": { id: 6031119, name: "iflix - ID" },
"imx": { id: 4176751, name: "imx" },
"imx1": { id: 4184516, name: "imx 1" },
"in-storyvideo": { id: 5909406, name: "In-Story Video" },
"indoclubbing": { id: 3529304, name: "Indoclubbing" },
"indosport": { id: 6017654, name: "Indosport" },
"inmobi": { id: 4852169, name: "InMobi" },
"innity.com": { id: 6275348, name: "Innity.com" },
"instagramid": { id: 3529919, name: "Instagram ID" },
"iqiyi_id": { id: 10287403, name: "IQIYI_ID" },
"jagid": { id: 6396401, name: "JAG ID" },
"jeniusid": { id: 4938239, name: "Jenius ID" },
"jivoxnetwork": { id: 6108868, name: "Jivox Network" },
"joox": { id: 4941938, name: "JOOX" },
"joox-video": { id: 6646571, name: "JOOX - Video" },
"jooxid": { id: 5934806, name: "Joox ID" },
"kapanlagi": { id: 5005651, name: "Kapanlagi" },
"kaskus.co.id": { id: 4947860, name: "kaskus.co.id" },
"kedo": { id: 5537308, name: "Kedo" },
"klyid": { id: 5359560, name: "KLY ID" },
"kompasgramediagroup": { id: 5740299, name: "Kompas Gramedia Group" },
"kompasid": { id: 4095519, name: "KOMPAS ID" },
"kontan.co.id": { id: 8985275, name: "kontan.co.id" },
"linetoday": { id: 4868371, name: "LINE TODAY" },
"liputan6.com": { id: 4040016, name: "liputan6.com" },
"lqa_tiktok": { id: 7502842, name: "lqa_TikTok" },
"magnite": { id: 9419139, name: "Magnite" },
"mainbasket": { id: 6327560, name: "MainBasket" },
"merdeka": { id: 8260347, name: "Merdeka" },
"microdrama": { id: 10510667, name: "Micro Drama" },
"mobilewalla": { id: 4895894, name: "Mobilewalla" },
"mojok.co": { id: 10232918, name: "Mojok.co" },
"noice": { id: 9018062, name: "Noice" },
"okezone": { id: 5693984, name: "Okezone" },
"olx.co.id": { id: 9542785, name: "OLX.co.id" },
"oppo": { id: 6514869, name: "oppo" },
"pikiranrakyat": { id: 9648430, name: "Pikiran Rakyat" },
"pockythailandfacebookpage_site": { id: 6104705, name: "Pocky Thailand Facebook Page_site" },
"pokkt": { id: 5433621, name: "POKKT" },
"pokkt.com": { id: 9143851, name: "pokkt.com" },
"publihsers": { id: 10510670, name: "Publihsers" },
"rctiplus": { id: 8686572, name: "RCTI Plus" },
"shareit": { id: 5261254, name: "Share It" },
"silverpushvn": { id: 6150114, name: "SilverPushVN" },
"sindonews": { id: 8984672, name: "SindoNews" },
"spotx": { id: 5280792, name: "Spot X" },
"spotify": { id: 5281395, name: "Spotify" },
"spotify.com": { id: 5075739, name: "spotify.com" },
"suara.com": { id: 8981340, name: "Suara.com" },
"symphonytv": { id: 6944904, name: "Symphony TV" },
"telkomsel": { id: 7011688, name: "Telkomsel" },
"telkomsel.com": { id: 4895261, name: "telkomsel.com" },
"tempo.co": { id: 8255871, name: "tempo.co" },
"test25": { id: 6149970, name: "test25" },
"thetradedesk-id": { id: 8426292, name: "The Trade Desk - ID" },
"tribunnews.com": { id: 5040762, name: "tribunnews.com" },
"twitter": { id: 4965577, name: "Twitter" },
"twitterad.": { id: 4893724, name: "Twitter Ad." },
"ucbrowser": { id: 4909290, name: "UC browser" },
"ussfeed": { id: 8701917, name: "USS FEED" },
"vcbl": { id: 6329909, name: "VCBL" },
"vcbl.id": { id: 9122480, name: "vcbl.id" },
"vidio": { id: 6275981, name: "Vidio" },
"vidio.com": { id: 6268792, name: "Vidio.com" },
"viuid": { id: 5501452, name: "VIU ID" },
"vungle": { id: 6110468, name: "Vungle" },
"wetv": { id: 9762732, name: "WeTV" },
"wmtracking": { id: 10541891, name: "WM Tracking" },
"www.cosmopolitan.co.id": { id: 4174170, name: "www.Cosmopolitan.co.id" },
"rcti": { id: 8686572, name: "RCTI Plus" }, 
"iqiyi": { id: 10287403, name: "IQIYI_ID" },
"viu": { id: 5501452, name: "VIU ID" },
"bilibili": { id: 10413919, name: "Bilibili" },
"grab": { id: 10314519, name: "Grab Ads" }
};

function onOpen() {
  SpreadsheetApp.getUi()
  .createMenu('🎬 OTT/Tracker Tools')
  .addItem('⚡ 1. Generate & Sync Taxonomy OTT', 'runOneClickOTT')
  .addSeparator()
  .addItem('📥 2. Generate Format CM360 Import', 'generateCM360ImportOTT')
  .addSeparator()
  .addItem('🔍 3. Cari Site ID (via API)', 'searchSiteCM360OTT')
  .addSeparator()
  .addItem('🔥 5. FULL PUSH API: Create Camp + Place + Creative', 'openPushAPIModal')
  .addToUi();
}

function openPushAPIModal() {
  var html = HtmlService.createHtmlOutputFromFile('Form')
      .setWidth(400)
      .setHeight(500);
  SpreadsheetApp.getUi().showModalDialog(html, 'Setelan PUSH API CM360');
}

function processPushAPI(formObject) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getActiveSheet();
  var data = sheet.getDataRange().getValues();

  var idxPlat = -1, idxCampName = -1, idxPlaceName = -1, idxLpName = -1, idxLpUrl = -1;
  var idxCreativeId = -1, idxLpId = -1, idxPlaceId = -1, headerRow = -1;

  for (var i = 0; i < data.length; i++) {
    if (data[i].indexOf("Campaign Name") > -1 && data[i].indexOf("Placement Name") > -1) {
      idxPlat = data[i].indexOf("Platform");
      idxCampName = data[i].indexOf("Campaign Name");
      idxPlaceName = data[i].indexOf("Placement Name");
      idxCreativeId = data[i].indexOf("Creative ID");
      idxLpId = data[i].indexOf("LP ID");
      idxLpName = data[i].indexOf("LP Name");
      idxLpUrl = data[i].indexOf("LP URL");
      idxPlaceId = data[i].indexOf("Placement ID");
      headerRow = i; 
      break;
    }
  }

  if (headerRow === -1) return { success: false, message: "Kolom Taxonomy tidak ditemukan!" };

  var firstCampaignName = "";
  for (var i = headerRow + 1; i < data.length; i++) {
    if (String(data[i][idxCampName]).trim() !== "") {
      firstCampaignName = String(data[i][idxCampName]).trim();
      break;
    }
  }

  var advertiserId = formObject.advId.trim();
  var existingCampaignId = formObject.campId.trim();
  var startDateApi = formObject.startDate;
  var endDateApi = formObject.endDate;

  PropertiesService.getUserProperties().setProperty("LAST_ADV_ID_OTT", advertiserId);

  var errors = [], successCount = 0;
  
  var createdLpMap = {}; 
  for (var i = headerRow + 1; i < data.length; i++) {
    var existLpName = String(data[i][idxLpName]).trim();
    var existLpId = String(data[i][idxLpId]).trim();
    if (existLpName !== "" && existLpId !== "" && existLpId !== "[KOSONG_ISI_DULU_DI_SHEET]") {
      createdLpMap[existLpName] = existLpId;
    }
  }

  try {
    var campaignId = existingCampaignId;

    if (campaignId === "") {
      var defaultLpName = "Default LP " + firstCampaignName;
      var defaultLpUrl = "https://www.google.com"; 
      var defaultLp = Dfareporting.AdvertiserLandingPages.insert({ advertiserId: advertiserId, name: defaultLpName, url: defaultLpUrl }, MY_PROFILE_ID);
      Utilities.sleep(2000);

      var newCampaign = Dfareporting.Campaigns.insert({
        advertiserId: advertiserId,
        name: firstCampaignName,
        startDate: startDateApi,
        endDate: endDateApi,
        defaultLandingPageId: defaultLp.id
      }, MY_PROFILE_ID);
      
      campaignId = newCampaign.id;
      Utilities.sleep(2000);
    } 

    for (var r = headerRow + 1; r < data.length; r++) {
      var row = data[r];
      var campName = String(row[idxCampName]).trim();
      var placeName = String(row[idxPlaceName]).trim();
      var lpName = String(row[idxLpName]).trim();
      var lpUrl = String(row[idxLpUrl]).trim();
      var rawPlat = String(row[idxPlat]).trim();
      var currentPlaceId = String(row[idxPlaceId]).trim();

      if (campName !== firstCampaignName || placeName === "" || currentPlaceId !== "") continue;

      var pubKey = rawPlat.toLowerCase().replace(/\s+|\+/g, ""); 
      var exactSiteId = "";
      for (var key in SITE_MAP_OTT) {
        if (pubKey.indexOf(key) > -1) { exactSiteId = SITE_MAP_OTT[key].id; break; }
      }
      if (!exactSiteId) { errors.push("Baris " + (r+1) + ": Site ID untuk " + rawPlat + " tidak ditemukan."); continue; }

      try {
        if (lpUrl.substring(0, 4).toLowerCase() !== "http") lpUrl = "https://" + lpUrl;

        var lpId;
        if (createdLpMap[lpName]) {
           lpId = createdLpMap[lpName]; 
        } else {
           var newLp = Dfareporting.AdvertiserLandingPages.insert({ advertiserId: advertiserId, name: lpName, url: lpUrl }, MY_PROFILE_ID);
           lpId = newLp.id;
           createdLpMap[lpName] = lpId; 
           Utilities.sleep(2000);
        }

        // 1. CREATE CREATIVE
        var newCreative = Dfareporting.Creatives.insert({
          advertiserId: advertiserId,
          name: placeName,
          type: 'TRACKING_TEXT',
          active: true
        }, MY_PROFILE_ID);
        var creativeId = newCreative.id;
        
        Utilities.sleep(3000); 

        // 2. ASSOCIATE CREATIVE TO CAMPAIGN (Required by CM360 API v5)
        try {
          Dfareporting.CampaignCreativeAssociations.insert(
            { creativeId: String(creativeId) },
            MY_PROFILE_ID,
            String(campaignId)
          );
        } catch (assocErr) {
          // Ignore if already associated
        }

        Utilities.sleep(3000);

        // 3. CREATE PLACEMENT
        var newPlacement = Dfareporting.Placements.insert({
          campaignId: campaignId,
          name: placeName,
          siteId: exactSiteId,
          compatibility: 'DISPLAY',
          size: { width: 1, height: 1 },
          paymentSource: 'PLACEMENT_AGENCY_PAID',
          tagFormats: ['PLACEMENT_TAG_TRACKING', 'PLACEMENT_TAG_TRACKING_IFRAME', 'PLACEMENT_TAG_TRACKING_JAVASCRIPT'],
          pricingSchedule: { startDate: startDateApi, endDate: endDateApi, pricingType: 'PRICING_TYPE_CPM' }
        }, MY_PROFILE_ID);
        var placementId = newPlacement.id;
        Utilities.sleep(3000);

        // 4. FIX ERROR 12029 (PAST DATE START DATE): 
        // CM360 strictly forbids Ad start time in the past. If the input start date is today or in the past,
        // we MUST use the exact current UTC timestamp (now.toISOString()) so it's never in the past.
        var now = new Date();
        var year = now.getFullYear();
        var month = '' + (now.getMonth() + 1); if (month.length < 2) month = '0' + month;
        var day = '' + now.getDate(); if (day.length < 2) day = '0' + day;
        var todayYMD = [year, month, day].join('-');

        var adStartTime;
        if (startDateApi <= todayYMD) {
          adStartTime = now.toISOString();
        } else {
          adStartTime = startDateApi + "T00:00:00Z";
        }
        var adEndTime = endDateApi + "T23:59:59Z";
        
        // 5. CREATE AD (With Exponential Backoff)
        var newAd = null;
        var maxRetries = 3;
        var attempt = 0;
        var adSuccess = false;

        while (attempt < maxRetries && !adSuccess) {
          try {
            attempt++;
            newAd = Dfareporting.Ads.insert({
              campaignId: campaignId,
              name: placeName,
              type: 'AD_SERVING_TRACKING',
              active: true,
              startTime: adStartTime,
              endTime: adEndTime,
              placementAssignments: [{ 
                placementId: String(placementId), 
                active: true 
              }],
              creativeRotation: { 
                type: 'CREATIVE_ROTATION_TYPE_RANDOM',
                creativeAssignments: [{ 
                  active: true, 
                  creativeId: String(creativeId),
                  weight: 1,
                  sequence: 1,
                  landingPageId: String(lpId),
                  clickThroughUrl: {
                    defaultLandingPage: false,
                    landingPageId: String(lpId)
                  }
                }] 
              }
            }, MY_PROFILE_ID);
            adSuccess = true;
          } catch (adErr) {
            if (attempt >= maxRetries) {
              throw adErr;
            }
            Utilities.sleep(4000 * attempt);
          }
        }

        // WRITE IDS TO SHEET
        sheet.getRange(r + 1, idxCreativeId + 1).setValue(creativeId).setBackground("#D9EAD3");
        sheet.getRange(r + 1, idxLpId + 1).setValue(lpId).setBackground("#D9EAD3");
        sheet.getRange(r + 1, idxPlaceId + 1).setValue(placementId).setBackground("#D9EAD3");
        
        successCount++;
        Utilities.sleep(2000); 

      } catch (err) {
        errors.push("Baris " + (r+1) + " (" + placeName + "): " + err.message);
      }
    }

    if (successCount > 0) {
      var msg = "🎉 BERHASIL!\n" + successCount + " baris berhasil diproses di CM360.";
      if (errors.length > 0) msg += "\n\n⚠️ Error pada beberapa baris:\n" + errors.join("\n");
      return { success: true, message: msg };
    } else {
      return { success: false, message: "Tidak ada baris yang diproses. Pastikan belum ada Placement ID di baris tersebut. Detail Error:\n" + errors.join("\n") };
    }

  } catch(e) {
    return { success: false, message: "Fatal API Error:\n" + e.message };
  }
}

function getDefaultDates() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetDateInfo = _getDatesFromSheetName(ss.getActiveSheet().getName());
  var userProps = PropertiesService.getUserProperties();
  return {
    advId: userProps.getProperty("LAST_ADV_ID_OTT") || "",
    start: _formatDateYMD(sheetDateInfo.start),
    end: _formatDateYMD(sheetDateInfo.end)
  };
}

function _formatDateYMD(dateStr) {
  var d = new Date(dateStr);
  if (isNaN(d.getTime())) d = new Date();
  var month = '' + (d.getMonth() + 1), day = '' + d.getDate(), year = d.getFullYear();
  if (month.length < 2) month = '0' + month;
  if (day.length < 2) day = '0' + day;
  return [year, month, day].join('-');
}

function runOneClickOTT() {
var activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
var sheet = activeSpreadsheet.getActiveSheet();

if (!sheet) return SpreadsheetApp.getUi().alert("Sheet tidak valid.");
var data = sheet.getDataRange().getValues();
var numRows = data.length; 
if (numRows < 2) return SpreadsheetApp.getUi().alert("Data kosong.");

var brandDataMap = {};
var campColIdx = -1, brandIdx = -1, nameCampIdx = -1, headerRowIdx = 0;

for (var i = 0; i < Math.min(10, numRows); i++) {
  if (data[i].indexOf("Brand") > -1 && data[i].indexOf("Platform") > -1) {
    headerRowIdx = i;
    brandIdx = data[i].indexOf("Brand");
    nameCampIdx = data[i].indexOf("Campaign");
    campColIdx = data[i].indexOf("Campaign Name");
    break; 
  }
}

var sheetDateInfo = _getMonthYear(sheet.getName());

for (var i = headerRowIdx + 1; i < numRows; i++) {
if (brandIdx > -1 && String(data[i][brandIdx]).trim() !== "") {
  var rawBrand = String(data[i][brandIdx]).trim();
  var rawCamp = nameCampIdx > -1 ? String(data[i][nameCampIdx]).trim() : "";
  var brandInfo = _getBrandInfo(rawBrand, rawCamp);
  var bCode = brandInfo.c;
  
  if (!brandDataMap[bCode]) {
    brandDataMap[bCode] = { po: null, months: [], year: sheetDateInfo.year };
  }
  
  var exMonths = _extractMonthIndices(rawCamp);
  for(var m=0; m<exMonths.length; m++) {
    if (brandDataMap[bCode].months.indexOf(exMonths[m]) === -1) {
      brandDataMap[bCode].months.push(exMonths[m]);
    }
  }
  
  var yearMatch = rawCamp.match(/20\d{2}/);
  if (yearMatch) brandDataMap[bCode].year = yearMatch[0];
}

if (campColIdx > -1) {
  var cName = String(data[i][campColIdx]).trim();
  if (cName !== "" && cName !== "Campaign Name") {
    var parts = cName.split("_OTT_");
    if (parts.length === 2) {
      var brand = parts[0];
      if (!brandDataMap[brand]) brandDataMap[brand] = { po: null, months: [], year: sheetDateInfo.year };
      var restParts = parts[1].split("_");
      
      var yearIdx = -1;
      for (var j = 0; j < restParts.length; j++) {
        if (restParts[j].match(/^20\d{2}$/)) { yearIdx = j; break; }
      }

      if (yearIdx > -1 && yearIdx < restParts.length - 1) {
        var poStr = restParts.slice(yearIdx + 1).join("_"); 
        if (poStr !== "[PO_NUMBER]" && poStr !== "") brandDataMap[brand].po = poStr;
      } else if (yearIdx === -1 && restParts.length >= 2) {
        var fallbackPo = restParts.slice(1).join("_");
        if (fallbackPo !== "[PO_NUMBER]" && fallbackPo !== "") brandDataMap[brand].po = fallbackPo;
      }
    }
  }
}
}

if (Object.keys(brandDataMap).length === 0) brandDataMap["DS"] = { po: null, months: [], year: sheetDateInfo.year };

var poMapping = {};
var ui = SpreadsheetApp.getUi();
for (var b in brandDataMap) {
if (brandDataMap[b].po) {
  poMapping[b] = brandDataMap[b].po;
} else {
  var promptMsg = "PO Number untuk Campaign OTT [" + b + "] belum ada!\n\nKetik/Paste PO Number di bawah, lalu klik OK.";
  var response = ui.prompt("Setup PO Number: " + b, promptMsg, ui.ButtonSet.OK_CANCEL);
  if (response.getSelectedButton() === ui.Button.OK) {
    var inputPo = response.getResponseText().trim();
    poMapping[b] = inputPo !== "" ? inputPo : "[PO_NUMBER]";
  } else {
    poMapping[b] = "[PO_NUMBER]"; 
  }
}
}

activeSpreadsheet.toast("Sedang memproses taxonomy OTT...", "Proses Berjalan", 3);

var outputHeaders = [
"Campaign Name", "Placement Name", "Creative ID", "LP ID", 
"LP Name", "LP URL", "Impression Tag (CM360)", "Click Tag (CM360)", "Status", "Placement ID"
];

var idxPlat = -1, idxJenis = -1, idxUrl = -1, outStartCol = -1;
var newCount = 0, updateCount = 0, colorCounter = 0;
var lpTracker = {}; 
var placementTracker = {}; 
var lpNameGlobalTracker = {}; 

for (var i = 0; i < numRows; i++) {
var row = data[i];
if (row.indexOf("Platform") > -1 && row.indexOf("Jenis") > -1) {
  idxBrand = row.indexOf("Brand");
  idxCamp = row.indexOf("Campaign");
  idxPlat = row.indexOf("Platform");
  idxJenis = row.indexOf("Jenis");
  idxUrl = row.indexOf("Landing Page");
  
  var clickTagCol = -1;
  for (var c = 0; c < row.length; c++) {
    if (String(row[c]).toLowerCase().indexOf("click tag") > -1) { clickTagCol = c; break; }
  }
  if (clickTagCol > -1) {
    outStartCol = clickTagCol + 2; 
  } else {
    var lastNoteCol = row.indexOf("Note") > -1 ? row.indexOf("Note") : idxUrl;
    outStartCol = lastNoteCol + 2; 
  }

  var currentHeader1 = String(sheet.getRange(i + 1, outStartCol).getValue()).trim();
  if (currentHeader1 !== "" && currentHeader1 !== "Campaign Name") {
    sheet.insertColumnsAfter(outStartCol - 1, outputHeaders.length); 
    data = sheet.getDataRange().getValues(); 
  }
  break;
}
}

if (outStartCol === -1) return ui.alert("Kolom Platform/Jenis tidak ditemukan.");

var targetRange = sheet.getRange(1, outStartCol, numRows, outputHeaders.length);
var batchValues = targetRange.getValues();
var batchBg = targetRange.getBackgrounds();
var batchFc = targetRange.getFontColors();
var batchW = targetRange.getFontWeights();
var batchAlign = targetRange.getHorizontalAlignments();

for (var i = 0; i < numRows; i++) {
var row = data[i];

if (row.indexOf("Platform") > -1 && row.indexOf("Jenis") > -1) {
  var hBg = [], hFc = [], hW = [], hA = [];
  for (var h=0; h<outputHeaders.length; h++) {
    if (outputHeaders[h] === "Creative ID" || outputHeaders[h] === "LP ID" || outputHeaders[h] === "Placement ID") {
      hBg.push("#F1C232"); hFc.push("black"); 
    } else {
      hBg.push("#4A86E8"); hFc.push("white"); 
    }
    hW.push("bold"); hA.push("center");
  }
  batchValues[i] = outputHeaders; batchBg[i] = hBg; batchFc[i] = hFc; batchW[i] = hW; batchAlign[i] = hA;
  continue;
}

if (idxPlat === -1 || !row[idxPlat]) continue;

var rawBrand = row[idxBrand] ? String(row[idxBrand]).trim() : "";
var rawCamp = row[idxCamp] ? String(row[idxCamp]).trim() : "";
var rawPlat = row[idxPlat] ? String(row[idxPlat]).trim() : "";
var rawJenis = row[idxJenis] ? String(row[idxJenis]).trim() : "";
var url = row[idxUrl] ? String(row[idxUrl]).trim() : "";

if (!rawPlat || !rawJenis) continue;

var outIdx = outStartCol - 1; 
var exCampName   = row.length > outIdx ? String(row[outIdx]).trim() : "";
var exPlace      = row.length > outIdx + 1 ? String(row[outIdx + 1]).trim() : "";
var exCreativeId = row.length > outIdx + 2 ? String(row[outIdx + 2]).trim() : ""; 
var exLpId       = row.length > outIdx + 3 ? String(row[outIdx + 3]).trim() : ""; 
var exLpName     = row.length > outIdx + 4 ? String(row[outIdx + 4]).trim() : "";
var exLpUrl      = row.length > outIdx + 5 ? String(row[outIdx + 5]).trim() : "";
var exImpTag     = row.length > outIdx + 6 ? String(row[outIdx + 6]).trim() : ""; 
var exClkTag     = row.length > outIdx + 7 ? String(row[outIdx + 7]).trim() : ""; 
var exStatus     = row.length > outIdx + 8 ? String(row[outIdx + 8]).trim() : ""; 
var exPlaceId    = row.length > outIdx + 9 ? String(row[outIdx + 9]).trim() : ""; 

var brandInfo = _getBrandInfo(rawBrand, rawCamp);
var bCode = brandInfo.c;

if (!brandDataMap[bCode]) brandDataMap[bCode] = { po: null, months: [], year: sheetDateInfo.year };

var platAlias = _getPlatformAlias(rawPlat);
var jenisAlias = _getJenisAlias(rawJenis);
var campContext = _getCampContext(rawCamp);

var aggMonthStr = _getMonthStringFromIndices(brandDataMap[bCode].months, sheetDateInfo.month);
var campYear = brandDataMap[bCode].year;
var currentPo = poMapping[bCode] || "[PO_NUMBER]";

var campName = bCode + "_OTT_" + aggMonthStr + "_" + campYear + "_" + currentPo;

var basePlacementName = brandInfo.p + "_" + platAlias + "_" + jenisAlias;
if (campContext !== "") basePlacementName += "_" + campContext;

var placementName = "";
if (!placementTracker[basePlacementName]) {
  placementTracker[basePlacementName] = 1;
  placementName = basePlacementName + "_1x1";
} else {
  placementTracker[basePlacementName]++;
  placementName = basePlacementName + "_V" + placementTracker[basePlacementName] + "_1x1";
}

if (!lpTracker[campName]) lpTracker[campName] = { urls: {} };
var cleanUrl = url.trim();

var baseLpName = platAlias + "_" + jenisAlias;
if (campContext !== "") baseLpName += "_" + campContext;

var lpName = "";
if (lpTracker[campName].urls[cleanUrl]) {
  lpName = lpTracker[campName].urls[cleanUrl]; 
} else {
  if (!lpNameGlobalTracker[baseLpName]) {
    lpNameGlobalTracker[baseLpName] = 1;
    lpName = baseLpName;
  } else {
    lpNameGlobalTracker[baseLpName]++;
    lpName = baseLpName + "_V" + lpNameGlobalTracker[baseLpName];
  }
  lpTracker[campName].urls[cleanUrl] = lpName;
}

var isNew = (exPlace === "");
var isChanged = (exCampName !== campName || exPlace !== placementName || exLpName !== lpName || exLpUrl !== url);

if (isNew || isChanged || exCreativeId === "" || exLpId === "") {
  var rowVals = [ campName, placementName, exCreativeId, exLpId, lpName, url, exImpTag, exClkTag, exStatus, exPlaceId ];
  colorCounter++;
  var baseBgColor = colorCounter % 2 === 0 ? "#F8F9FA" : "#FFFFFF"; 

  var rowColors = [], rowFonts = [], rW = [], rA = [];
  for(var col=0; col<outputHeaders.length; col++) {
    rowColors.push(baseBgColor); rowFonts.push("black"); rW.push("normal"); rA.push("left");
  }
  if (exCreativeId === "") { rowColors[2] = "#FFF2CC"; rowFonts[2] = "#B45F06"; } 
  if (exLpId === "") { rowColors[3] = "#FFF2CC"; rowFonts[3] = "#B45F06"; } 
  if (exPlaceId === "") { rowColors[9] = "#FFF2CC"; rowFonts[9] = "#B45F06"; } 

  batchValues[i] = rowVals; batchBg[i] = rowColors; batchFc[i] = rowFonts; batchW[i] = rW; batchAlign[i] = rA;
  if (isNew) newCount++; else updateCount++;
} else { colorCounter++; }
}

targetRange.setValues(batchValues).setBackgrounds(batchBg).setFontColors(batchFc)
         .setFontWeights(batchW).setHorizontalAlignments(batchAlign).setVerticalAlignment("middle").setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);

sheet.autoResizeColumns(outStartCol, outputHeaders.length);
sheet.autoResizeRows(1, numRows);

var msg = "Selesai! ✨\n\n• " + newCount + " Naming baru\n• " + updateCount + " disinkronisasi.";
if (newCount === 0 && updateCount === 0) msg = "Semua data sudah up-to-date.";
ui.alert(msg);
}

function generateCM360ImportOTT() {
var ss = SpreadsheetApp.getActiveSpreadsheet();
var sheet = ss.getActiveSheet();
var data = sheet.getDataRange().getValues();

var outputHeaders = [
"Site ID\n(Placement)", "Site name\n(Placement)", "Placement ID\n(Placement)", "Placement name\n(Placement)", 
"Group ID\n(Placement)", "Group type\n(Placement)", "Primary placement\n(Placement)", "Status\n(Placement)", 
"Compatibility\n(Placement)", "Dimensions\n(Placement)", "Orientation\n(Placement)", "Testing start date\n(Placement)", 
"Start date\n(Placement)", "End date\n(Placement)", "Include in rotation\n(Placement assignment)", "Unassign\n(Placement assignment)", 
"Ad ID\n(Ad)", "Ad name\n(Ad)", "Type\n(Ad)", "Status\n(Ad)", 
"Start time\n(Ad)", "End time\n(Ad)", "Time zone ID", "Hard cut-off\n(Ad)", 
"Click tracker uses default landing page\n(Ad)", "Click tracker landing page ID\n(Ad)", "Click tracker landing page name\n(Ad)", "Click tracker click-through URL\n(Ad)", 
"Creative ID\n(Creative)", "Creative name\n(Creative)", "Type\n(Creative)", "Creative compatibility\n(Creative)", 
"Start time\n(Creative assignment)", "End time\n(Creative assignment)", "Uses default landing page\n(Creative assignment)", "Landing page ID\n(Creative assignment)", 
"Landing page name\n(Creative assignment)", "Click-through URL\n(Creative assignment)", "Include in rotation\n(Creative assignment)", "Unassign\n(Creative assignment)"
]; 

var dateInfo = _getDatesFromSheetName(sheet.getName());
var idxOutStart = -1, idxPlatData = -1;

for (var i = 0; i < data.length; i++) {
if (data[i].indexOf("Campaign Name") > -1 && data[i].indexOf("Placement Name") > -1) {
  idxOutStart = data[i].indexOf("Campaign Name");
  idxPlatData = data[i].indexOf("Platform");
  break;
}
}

if (idxOutStart === -1) return SpreadsheetApp.getUi().alert("Taxonomy belum ada!");

var validRowsData = [];
var uniqueCampaigns = [];

for (var i = 0; i < data.length; i++) {
var row = data[i];
var rawPlat = row[idxPlatData] ? String(row[idxPlatData]).trim() : "";

var campName = String(row[idxOutStart]).trim();
var placementName = String(row[idxOutStart + 1]).trim(); 
var exCreativeId = String(row[idxOutStart + 2]).trim(); 
var exLpId = String(row[idxOutStart + 3]).trim();       
var lpName = String(row[idxOutStart + 4]).trim(); 
var lpUrl = String(row[idxOutStart + 5]).trim();

if (placementName !== "" && lpUrl !== "" && placementName !== "Placement Name") {
  validRowsData.push({ campName: campName, platform: rawPlat, placementName: placementName, creativeId: exCreativeId, lpId: exLpId, lpName: lpName });
  if (uniqueCampaigns.indexOf(campName) === -1 && campName !== "") uniqueCampaigns.push(campName);
}
}

if (validRowsData.length === 0) return SpreadsheetApp.getUi().alert("Tidak ada data valid yang bisa di-export.");

var selectedCampaign = uniqueCampaigns[0];
if (uniqueCampaigns.length > 1) {
var msg = "Ditemukan " + uniqueCampaigns.length + " Campaign berbeda:\n\n";
for(var c=0; c<uniqueCampaigns.length; c++) msg += (c+1) + ". " + uniqueCampaigns[c] + "\n";
var response = SpreadsheetApp.getUi().prompt("Pilih Campaign", msg + "\nKetik angka (1/" + uniqueCampaigns.length + ") untuk diexport:", SpreadsheetApp.getUi().ButtonSet.OK_CANCEL);
if (response.getSelectedButton() !== SpreadsheetApp.getUi().Button.OK) return; 
selectedCampaign = uniqueCampaigns[parseInt(response.getResponseText()) - 1];
}

var todayStr = dateInfo.start;
var endMonthStr = dateInfo.end;
var ui = SpreadsheetApp.getUi();
var startResponse = ui.prompt("📅 Set Start Date", "Kosongkan pakai " + todayStr, ui.ButtonSet.OK_CANCEL);
if (startResponse.getSelectedButton() !== SpreadsheetApp.getUi().Button.OK) return;
var customStartDate = startResponse.getResponseText().trim().replace(/-/g, '/') || todayStr;

var endResponse = ui.prompt("📅 Set End Date", "Kosongkan pakai " + endMonthStr, ui.ButtonSet.OK_CANCEL);
if (endResponse.getSelectedButton() !== SpreadsheetApp.getUi().Button.OK) return;
var customEndDate = endResponse.getResponseText().trim().replace(/-/g, '/') || endMonthStr;

var outRows = [], missingSites = [], isLpEmpty = false; 

for (var i = 0; i < validRowsData.length; i++) {
var item = validRowsData[i];
if (item.campName === selectedCampaign) {
  var pubKey = item.platform.toLowerCase().replace(/\s+|\+/g, ""); 
  var exactSiteId = "", exactSiteName = item.platform;
  for (var key in SITE_MAP_OTT) {
    if (pubKey.indexOf(key) > -1) { exactSiteId = parseInt(SITE_MAP_OTT[key].id, 10); exactSiteName = SITE_MAP_OTT[key].name; break; }
  }
  if (exactSiteId === "" && missingSites.indexOf(item.platform) === -1) missingSites.push(item.platform);

  var finalCreativeId = item.creativeId !== "" ? item.creativeId : ""; 
  var finalLpId = item.lpId !== "" ? item.lpId : "[KOSONG_ISI_DULU_DI_SHEET]";
  if(item.lpId === "") isLpEmpty = true;

  outRows.push([
    exactSiteId, exactSiteName, "", item.placementName, "", "", "", "Active", "Display", "1x1", "", 
    "", customStartDate, customEndDate, "Yes", "No", "", item.placementName, "Tracking", "Active", 
    "", "", "Asia/Jakarta", "No", "", "", "", "", finalCreativeId, item.placementName, "Tracking", "", 
    "", "", "No", finalLpId, item.lpName, "", "Yes", "No"         
  ]);
}
}

if (missingSites.length > 0) return ui.alert("⚠️ GAGAL! Platform OTT belum terdaftar ID-nya:\n- " + missingSites.join("\n- "));

ss.toast("Membuat file terpisah...", "Proses Ekspor", 3);
var cleanCampNameFile = selectedCampaign.replace(/[\\/:\*\?"\|]/g, "-");
var exportSS = SpreadsheetApp.create("CM360_OTT_Export_" + cleanCampNameFile);

try {
  var activeFile = DriveApp.getFileById(ss.getId());
  var parents = activeFile.getParents();
  if (parents.hasNext()) { DriveApp.getFileById(exportSS.getId()).moveTo(parents.next()); }
} catch(e) {}

var outSheet = exportSS.getSheets()[0];
outSheet.setName("Campaign spreadsheet");
outSheet.getRange(1, 1, 1, outputHeaders.length).setNumberFormat("@").setValues([outputHeaders]).setBackground("#EFEFEF").setFontWeight("bold");
outSheet.getRange(2, 12, outRows.length, 3).setNumberFormat("@"); 
outSheet.getRange(2, 21, outRows.length, 2).setNumberFormat("@"); 
outSheet.getRange(2, 33, outRows.length, 2).setNumberFormat("@"); 
outSheet.getRange(2, 1, outRows.length, outputHeaders.length).setValues(outRows);
outSheet.getRange(2, 36, outRows.length, 1).setBackground("#FFF2CC").setFontColor("#B45F06").setFontWeight("bold");
outSheet.autoResizeColumns(1, outputHeaders.length);
ui.showModalDialog(HtmlService.createHtmlOutput('<a href="' + exportSS.getUrl() + '" target="_blank" style="padding:12px;background:#34A853;color:white;text-decoration:none;border-radius:6px;font-weight:bold;">Buka File Export Excel</a>').setWidth(400).setHeight(150), "Status Export");
}

function searchSiteCM360OTT() {
var ui = SpreadsheetApp.getUi();
var response = ui.prompt("Cari Site di CM360 API", "Masukkan nama Platform OTT (contoh: vidio, wetv):", ui.ButtonSet.OK_CANCEL);
if (response.getSelectedButton() !== ui.Button.OK) return;
var keyword = response.getResponseText().trim();
if (keyword === "") return;
try {
var searchResult = Dfareporting.Sites.list(MY_PROFILE_ID, { searchString: keyword, sortField: "ID", sortOrder: "DESCENDING" }).sites;
if (!searchResult || searchResult.length === 0) return ui.alert("Hasil API", "Platform '" + keyword + "' TIDAK DITEMUKAN", ui.ButtonSet.OK);
var msg = "Menemukan " + searchResult.length + " kecocokan:\n\n";
for (var i = 0; i < Math.min(searchResult.length, 10); i++) msg += "✅ ID: " + searchResult[i].id + " | " + searchResult[i].name + "\n";
ui.alert("Pencarian Live API", msg, ui.ButtonSet.OK);
} catch (e) { ui.alert("API Error", e.message, ui.ButtonSet.OK); }
}

function _getBrandInfo(rawBrand, rawCampaign) {
var b = rawBrand.toUpperCase(); var c = (rawCampaign || "").toUpperCase();
if (b.includes("SUPER ESPRESSO GOLD") || b === "DSEG" || c.includes("DSEG")) return { c: "DSEG", p: "DSEG" };
if (b.includes("DJARUM SUPER") && c.includes("STACK")) return { c: "DS_STACK", p: "DS_STACK" };
if (b.includes("NEW PRODUCT") || c.includes("NEW PRODUCT")) return { c: "DS_NEW_PRODUCT", p: "DS_New_Product" };
if (b.includes("D76 ROYAL APEL") || b === "D76 APEL" || c.includes("APEL")) return { c: "D76_ROYAL_APPLE", p: "D76_ROYAL_APPLE" };
if (b.includes("KURMA ROYAL") || c.includes("KURMA ROYAL")) return { c: "D76_KURMA_ROYAL", p: "D76_Kurma_Royal" };
if (b.includes("ROYAL WRAPPING") || c.includes("ROYAL WRAPPING")) return { c: "D76_ROYAL_WRAPPING", p: "D76_Royal_Wrapping" };
if (b.includes("MLD FRESH COLA") || c.includes("FRESH COLA")) return { c: "MLD_FRESHCOLA", p: "MLD_FRESHCOLA" };
if (b.includes("MLD BLACKSERIES") || c.includes("BLACKSERIES")) return { c: "MLD_BLACKSERIES", p: "MLD_BLACKSERIES" };
if (b.includes("MANGOBOOST") || b.includes("MANGO BOOST")) return { c: "LA_ICE_MANGOBOOST", p: "LA_Ice_Mangoboost" };
if (b.includes("LA ICE GLASS")) return { c: "LA_ICE_GLASS", p: "LA_Ice_Glass" };
if (b.includes("LA ICE") && !b.includes("GLASS")) return { c: "LA_ICE", p: "LA_Ice" };
if (b.includes("LA BOLD")) return { c: "LA_BOLD", p: "LA_Bold" };
if (b.includes("DC ELITE") || c.includes("DC ELITE")) return { c: "DC_ELITE", p: "DC_ELITE" };
if (b.includes("DJARUM CORPORATE") || b === "DC") return { c: "DCORPORATE", p: "DC" }; 
if (b.includes("DS KRETEK") || c.includes("KRETEK")) return { c: "DS_KRETEK", p: "DS_Kretek" };
if (b.includes("SPESIAL EDITION") || b.includes("SPECIAL EDITION") || c.includes("SPECIAL EDITION")) return { c: "DS_SPECIAL_EDITION", p: "DS_Special_Edition" };
if (b.includes("DJARUM SUPER") && !c.includes("STACK")) return { c: "DS", p: "DS" };
var def = b.replace(/\s+/g, "_"); return { c: def, p: def };
}

function _getCampContext(text) {
var t = text.toUpperCase(), ctx = [];
if (t.includes("SEA GAMES") || t.includes("SEAGAMES")) ctx.push("SeaGames");
if (t.includes("WCQ")) ctx.push("WCQ");
if (t.includes("COPA DEL REY")) ctx.push("CopaDelRey");
if (t.includes("AFC")) ctx.push("AFC");
if (t.includes("U17")) ctx.push("U17");
if (t.includes("SUPER LEAGUE")) ctx.push("SuperLeague");
if (t.includes("LALALA FEST") || t.includes("LALALAFEST")) ctx.push("LalalaFest");
if (t.includes("FUTSAL")) ctx.push("Futsal");
if (t.includes("JINGLE")) ctx.push("Jingle");
if (t.includes("BENEFIT")) ctx.push("Benefit");
if (t.includes("LEBARAN")) ctx.push("Lebaran");
if (t.includes("PUASA")) ctx.push("Puasa");
if (t.includes("HIGO")) ctx.push("HIGO");
if (t.includes("MALE") && !t.includes("FEMALE")) ctx.push("Male");
if (t.includes("FEMALE")) ctx.push("Female");
if (t.includes("NON MOBILE") || t.includes("NON-MOBILE")) ctx.push("Non_Mobile");
else if (t.includes("MOBILE")) ctx.png ? ctx.push("Mobile") : ctx.push("Mobile");
if (t.includes("PATTERN")) ctx.push("Pattern");
if (t.includes("KELAP KELIP") || t.includes("KELAP-KELIP")) ctx.push("KelapKelip");
if (t.includes("CLICK TRACKER")) ctx.push("ClickTracker");
return ctx.join("_");
}

function _extractMonthIndices(text) {
var t = text.toUpperCase(), regex = /\b(JAN|JANUARY|JANUARI|FEB|FEBRUARY|FEBRUARI|MAR|MARCH|MARET|APR|APRIL|MAY|MEI|JUN|JUNE|JUNI|JUL|JULY|JULI|AUG|AUGUST|AGUSTUS|AGU|SEP|SEPTEMBER|OCT|OCTOBER|OKTOBER|OKT|NOV|NOVEMBER|DEC|DECEMBER|DESEMBER|DES)\b/g, m, indices = [];
var monthMap = { "JAN":1, "JANUARY":1, "JANUARI":1, "FEB":2, "FEBRUARY":2, "FEBRUARI":2, "MAR":3, "MARCH":3, "MARET":3, "APR":4, "APRIL":4, "MAY":5, "MEI":5, "JUN":6, "JUNE":6, "JUNI":6, "JUL":7, "JULY":7, "JULI":7, "AUG":8, "AUGUST":8, "AGUSTUS":8, "AGU":8, "SEP":9, "SEPTEMBER":9, "OCT":10, "OCTOBER":10, "OKTOBER":10, "OKT":10, "NOV":11, "NOVEMBER":11, "DEC":12, "DECEMBER":12, "DESEMBER":12, "DES":12 };
while ((m = regex.exec(t)) !== null) { var idx = monthMap[m[1]]; if (indices.indexOf(idx) === -1) indices.push(idx); }
return indices;
}

function _getMonthStringFromIndices(indices, fallbackStr) {
if (!indices || indices.length === 0) return fallbackStr;
indices.sort(function(a, b) { return a - b; }); 
var names = ["", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"], res = [];
for(var i = 0; i < indices.length; i++) res.push(names[indices[i]]);
return res.join("_");
}

function _getPlatformAlias(rawPlat) {
var p = rawPlat.trim();
if (p.toUpperCase().includes("RCTI")) return "RCTI";
if (p.toUpperCase().includes("VIDIO")) return "Vidio";
if (p.toUpperCase().includes("WETV")) return "WeTV";
if (p.toUpperCase().includes("IQIYI")) return "IQIYI";
if (p.toUpperCase().includes("VIU")) return "Viu";
if (p.toUpperCase().includes("BILIBILI")) return "Bilibili";
if (p.toUpperCase().includes("JOOX")) return "JOOX";
if (p.toUpperCase().includes("GRAB")) return "GrabAds";
return p.replace(/\s+/g, "");
}

function _getJenisAlias(rawJenis) {
var j = rawJenis.trim();
if (j.toUpperCase().includes("PRE ROLL")) return "PreRoll";
if (j.toUpperCase().includes("POP UP") || j.toUpperCase().includes("POPUP")) return "PopUpBanner";
if (j.toUpperCase().includes("SPLASH")) return "SplashAd";
if (j.toUpperCase().includes("LIVE AD") || j.toUpperCase().includes("LAI")) return "LiveAdIns";
if (j.toUpperCase().includes("AD SPOT") || j.toUpperCase().includes("ADSPOT")) return "AdSpot";
return j.replace(/\s+/g, "_");
}

function _getDatesFromSheetName(sheetName) {
var upper = sheetName.toUpperCase(), date = new Date(), yearMatch = sheetName.match(/20\d{2}/), year = yearMatch ? parseInt(yearMatch[0], 10) : date.getFullYear();
var monthIdx = date.getMonth(), months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
for (var i = 0; i < months.length; i++) { if (upper.indexOf(months[i]) > -1) { monthIdx = i; break; } }
if (upper.indexOf("MEI") > -1) monthIdx = 4; if (upper.indexOf("AGU") > -1) monthIdx = 7; if (upper.indexOf("OKT") > -1) monthIdx = 9; if (upper.indexOf("DES") > -1) monthIdx = 11;
var startD = new Date(year, monthIdx, 1), endD = new Date(year, monthIdx + 1, 0), today = new Date(), todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
if (startD.getTime() <= todayMidnight.getTime()) startD = new Date(today.getFullYear(), today.getMonth(), today.getDate());
if (endD.getTime() < startD.getTime()) endD = new Date(startD.getFullYear(), startD.getMonth() + 1, 0);
function fmtDate(d) { return ("0" + (d.getMonth() + 1)).slice(-2) + "/" + ("0" + d.getDate()).slice(-2) + "/" + d.getFullYear(); }
return { start: fmtDate(startD), end: fmtDate(endD), monthName: months[monthIdx] + "_" + year };
}

function _getMonthYear(sheetName) {
var upper = sheetName.toUpperCase(), month = "JAN";
if (upper.indexOf("JAN") > -1) month = "JAN"; else if (upper.indexOf("FEB") > -1) month = "FEB"; else if (upper.indexOf("MAR") > -1) month = "MAR"; else if (upper.indexOf("APR") > -1) month = "APR"; else if (upper.indexOf("MAY") > -1 || upper.indexOf("MEI") > -1) month = "MAY"; else if (upper.indexOf("JUN") > -1) month = "JUN"; else if (upper.indexOf("JUL") > -1) month = "JUL"; else if (upper.indexOf("AUG") > -1 || upper.indexOf("AGU") > -1) month = "AUG"; else if (upper.indexOf("SEP") > -1) month = "SEP"; else if (upper.indexOf("OCT") > -1 || upper.indexOf("OKT") > -1) month = "OCT"; else if (upper.indexOf("NOV") > -1) month = "NOV"; else if (upper.indexOf("DEC") > -1 || upper.indexOf("DES") > -1) month = "DEC";
var yearMatch = sheetName.match(/20\d{2}/), year = yearMatch ? yearMatch[0] : new Date().getFullYear().toString();
return { month: month, year: year };
}
