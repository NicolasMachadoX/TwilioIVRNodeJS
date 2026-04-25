const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");
const app = express();
require('dotenv').config();

// Twilio Conf
// Twilio Conf
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// PhoneNumbers
const webAppNumber = process.env.WEB_APP_NUMBER;
const mobileNumber = process.env.MOBILE_NUMBER;
const apiDevNumber = process.env.API_DEV_NUMBER;
const healthcareRepNumber = process.env.HEALTHCARE_REP_NUMBER;
const healthcareBugsNumber = process.env.HEALTHCARE_BUGS_NUMBER;
const componentSalesNumber = process.env.COMPONENT_SALES_NUMBER;
const inventoryCaptureNumber = process.env.INVENTORY_CAPTURE_NUMBER;
const componentSupportNumber = process.env.COMPONENT_SUPPORT_NUMBER;
const warehouseMgmtNumber = process.env.WAREHOUSE_MGMT_NUMBER;
const inventoryTrackingNumber = process.env.INVENTORY_TRACKING_NUMBER;
const logisticsNumber = process.env.LOGISTICS_NUMBER;
const creditSalesNumber = process.env.CREDIT_SALES_NUMBER;
const creditServiceNumber = process.env.CREDIT_SERVICE_NUMBER;
const saveNewportNumber = process.env.SAVE_NEWPORT_NUMBER;
const componentNewsNumber = process.env.COMPONENT_NEWS_NUMBER;
const newsAdsNumber = process.env.NEWS_ADS_NUMBER;
const trafficTicketNumber = process.env.TRAFFIC_TICKET_NUMBER;
const licensePlateNumber = process.env.LICENSE_PLATE_NUMBER;
const trafficAdsNumber = process.env.TRAFFIC_ADS_NUMBER;
const registerPetNumber = process.env.REGISTER_PET_NUMBER;
const BillingNumber = process.env.BILLING_NUMBER;
const twilioPhone = process.env.TWILIO_PRIMARY_PHONE;
const twilioSecundaryPhone = process.env.TWILIO_SECONDARY_PHONE;
const emergencyPhone = process.env.EMERGENCY_PHONE; 
const userPhone = process.env.USER_PHONE;


app.use(bodyParser.urlencoded({ extended: false }));


function getPacificTime(){
  const options = { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
  const pacificTime = new Date().toLocaleString('en-US', options);
  const [hours, minutes] = pacificTime.split(':').map(num => parseInt(num, 10));
  return hours;
};





const firstCall = async (req, res) => {

    const currentHour = getPacificTime();

    if (currentHour >= 3 && currentHour < 4) {
      const callNocture = await client.calls.create({
        url: "https://your-ngrok-url.ngrok-free.app/voiceEmer", 
        to: userPhone,
        from: twilioSecundaryPhone,
      });
  
      res.send(`Llamada iniciada. SID: ${callNocture.sid}`);
    
    }else{

      const call = await client.calls.create({
        url: "https://your-ngrok-url.ngrok-free.app/voice", 
        to: userPhone,
        from: twilioPhone,
      });

      res.send(`Llamada iniciada. SID: ${call.sid}`);
    }

};




const normalCall = (req,res) => {
  {
    const twiml = new twilio.twiml.VoiceResponse();
 
   
       /* twiml.say("audio/Main Menu/Main Menu Greeting.m4a", {voice: "alice",language: "es-ES",});
       twiml.say("audio/Main Menu/Custom Software Dev 1.m4a", {voice: "alice",language: "es-ES",});
       twiml.say("audio/Main Menu/Healthcare 2.m4a", {voice: "alice",language: "es-ES",});
       twiml.say("audio/Main Menu/Component Prod 3.m4a", {voice: "alice",language: "es-ES",});
       twiml.say("audio/Main Menu/Warehouse prod 4.m4a", { voice: "alice",language: "es-ES",});
       twiml.say("audio/Main Menu/Credit Prod 5.m4a", { voice: "alice", language: "es-ES",});
       twiml.say("audio/Main Menu/News Prod 6.m4a", { voice: "alice",language: "es-ES", });
       twiml.say("audio/Main Menu/Traffic Tix and Registration 7.m4a", {voice: "alice", language: "es-ES",});
       twiml.say("audio/Main Menu/Pet Products 8.m4a", {voice: "alice",language: "es-ES",});
       twiml.say("audio/Main Menu/Billing 9.m4a", {voice: "alice",language: "es-ES",}); */
       twiml.say("audio/Main Menu/Hear menu #.m4a", { voice: "alice",language: "es-ES",});

          
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherMainMenu",
      method: "POST",
    });
  
  
    res.type("text/xml");
    res.send(twiml.toString());
  }
};


 // AFTER HOURS CALL

const AfterHoursCall = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  
  twiml.play("audio/VM recordings/AfterHours.m4a"); 
  twiml.play("audio/VM recordings/Emergency2.m4a");

  const gatherAH = twiml.gather({
    numDigits: 1,
    action: "/gatherAH",
    method: "POST"
  });

  res.type("text/xml");
  res.send(twiml.toString());
};

const handleGatherAH = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === '*') {
    // Llama al número de emergencia
    twiml.dial({
      action: '/handle-emergency-call',
      method: 'POST'
    }, emergencyPhone); // Reemplaza con tu número real
  } else {
    
    invalid();
    twiml.hangup();
  }

  res.type("text/xml");
  res.send(twiml.toString());
};

// Nueva ruta para manejar resultado de la llamada
app.post('/handle-emergency-call', (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  invalid(twiml);
  res.type("text/xml");
  res.send(twiml.toString());
});

app.post("/gatherAH", handleGatherAH);

//Invalid

function invalid(twiml) {
  // Reproduce invailid audio response
  twiml.play("audio/VM recordings/Invalid.m4a");
  twiml.hangup();
  return twiml;
}


///Main Menu Gather

const gatherMainMenu = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {

    const gather1 = twiml.gather({
      numDigits: 1,
      action: "/gatherCustomSoftwareDevelopment",
      method: "POST",
    });
    twiml.say("audio/Custom Software Development/Custom Software Menu.m4a", {voice: "alice",language: "es-ES",});
    twiml.say("audio/Custom Software Development/Web app 1.m4a", {  voice: "alice", language: "es-ES", });
    twiml.say("audio/Custom Software Development/Mobile 2.m4a", { voice: "alice", language: "es-ES", });
    twiml.say("audio/Custom Software Development/API Dev 3.m4a", {  voice: "alice",  language: "es-ES",});
    twiml.say("audio/Custom Software Development/Billing 9.m4a", { voice: "alice", language: "es-ES", });
    twiml.say("audio/Custom Software Development/Return #.m4a", { voice: "alice",  language: "es-ES",});
    twiml.say( "audio/Custom Software Developmen/Repeat star.m4a" , { voice: "alice", language: "es-ES", });

  } else if (digit === "2") {

 
    twiml.say("audio/Healtcare Products/Healthcare Main.m4a", {voice: "alice",language: "es-ES",});
    twiml.say("audio/Healthcare Products/Customer Service 1.m4a", {voice: "alice",language: "es-ES",});
    twiml.say("audio/Healthcare Products/Bugs reports 2.m4a", {voice: "alice",language: "es-ES",});
    twiml.say("audio/Healthcare Products/Billing 9.m4a" , { voice: "alice",language: "es-ES",});
    twiml.say("audio/Healthcare Products/Return #.m4a", {voice: "alice",language: "es-ES",}); 
    twiml.say("audio/Healthcare Products/Repeat star.m4a", {voice: "alice", language: "es-ES",});

    const gather2 = twiml.gather({
      numDigits: 1,
      action: "/gatherHealthcareProducts",
      method: "POST",
          });

    
    } else if (digit === "3") {
      
        const gather3 = twiml.gather({
          numDigits: 1,
          action: "/gatherNewsProducts",
          method: "POST",
        });

      twiml.say("audio/Component Products/Component Products Main.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/component sales 1.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/Inventory Capture 2.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/Component News 3.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/Customer Support 4.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/Billing 9.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/Return #.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Component Products/Repeat star.m4a", { voice: "alice", language: "es-ES" });
  } else if (digit === "4") {
    const gather4 = twiml.gather({
      numDigits: 1,
      action: "/gatherWarehousingProducts",
      method: "POST",
    });
      twiml.say("audio/Warehousing Products/Warehouse Main.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Warehousing Products/Warehouse mgmt 1.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Warehousing Products/Inventory tracking 2.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Warehousing Products/Logistics 3.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Warehousing Products/Billing 9.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Warehousing Products/Return #.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Warehousing Products/Repeat star.m4a", { voice: "alice", language: "es-ES" });
  } else if (digit === "5") {
    const gather5 = twiml.gather({
      numDigits: 1,
      action: "/gatherCreditProducts",
      method: "POST",
    });
  
      twiml.say("audio/Credit Products/Credict Products Main.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Credit Products/Warehouse mgmt 1.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Credit Products/Credit Customer Service 2.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Credit Products/Billing 9.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Credit Products/Return #.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Credit Products/Repeat star.m4a", { voice: "alice", language: "es-ES" });
    } else if (digit === "6") {
      const gather6 = twiml.gather({
        numDigits: 1,
        action: "/gatherNewsProducts",
        method: "POST",
      });
    
      twiml.say("audio/News Products/News Main.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/News Products/Save Newport 1.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/News Products/Component News 2.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/News Products/Ads 3.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/News Products/Billing 9.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/News Products/Return #.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/News Products/Repeat star.m4a", { voice: "alice", language: "es-ES" });
  } else if (digit === "7") {
            const gather7 = twiml.gather({
              numDigits: 1,
              action: "/gatherTrafficTickets",
              method: "POST",
            });
          
      
      twiml.say("audio/Traffic ticket disputes and license plate registration/Traffic Ticket- License Main.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Traffic ticket disputes and license plate registration/Traffict Ticket 1.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Traffic ticket disputes and license plate registration/License Plate 2.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Traffic ticket disputes and license plate registration/Ads 3.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Traffic ticket disputes and license plate registration/Billing 9.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Traffic ticket disputes and license plate registration/Return #.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Traffic ticket disputes and license plate registration/Repeat star.m4a", { voice: "alice", language: "es-ES" });
  } else if (digit === "8") {
            const gather8 = twiml.gather({
              numDigits: 1,
              action: "/gatherPetProducts",
              method: "POST",
          });

     
      twiml.say("audio/Pet Products/Pet Products Main.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Pet Products/Register Pet 1.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Pet Products/Billing 9.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Pet Products/Return #.m4a", { voice: "alice", language: "es-ES" });
      twiml.say("audio/Pet Products/Repeat star.m4a", { voice: "alice", language: "es-ES" });
  } else if (digit === "9") {

    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say("Billing Selected", {voice: "alice", language: "en-US"});
    twiml.dial(BillingNumber);
    res.type("text/xml").send(twiml.toString());

  }  else if (digit === "*") {

    const twiml = new twilio.twiml.VoiceResponse();
    normalCall();
    res.type("text/xml").send(twiml.toString());
  } else {
     invalid(twiml)
  }
  
  twiml.redirect("/voice");
  

  res.type("text/xml");
  res.send(twiml.toString());
};




app.post("/voice", normalCall)

app.post("/voiceEmer", AfterHoursCall)

app.post("/gatherMainMenu", gatherMainMenu );

app.get("/call", firstCall );





const gatherBilling = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Billing Selected", {voice: "alice", language: "en-US"});
  twiml.dial(BillingNumber);
  res.type("text/xml").send(twiml.toString());
};



// Custom Software Development 1
const gatherCustomSoftwareDevelopment = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {

    twiml.redirect("/gatherWebApp");
  } else if (digit === "2") {
    
    twiml.redirect("/gatherMobile");
  } else if (digit === "3") {
   
    twiml.redirect("/gatherAPIDev");
  } else if (digit === "9") {
   
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // Back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherCustomSoftwareDevelopment",
      method: "POST",
    });
    twiml.say("audio/Custom Software Development/Custom Software Menu.m4a", {voice: "alice", language: "es-ES"});
  
  } else {
    invalid(twiml)
    twiml.redirect("/gatherCustomSoftwareDevelopment");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};


// Healthcare Products 2
const gatherHealthcareProducts = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
    // Customer Service
    twiml.redirect("/gatherHealthcareCustomerService");
  } else if (digit === "2") {
    // Bugs reports
    twiml.redirect("/gatherHealthcareBugs");
  } else if (digit === "9") {
    // Billing
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // Back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherHealthcareProducts",
      method: "POST",
    });
    twiml.say("audio/Healthcare Products/Healthcare Main.m4a", {voice: "alice", language: "es-ES"});
  
  } else {
    invalid(twiml)
    twiml.redirect("/gatherHealthcareProducts");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};


//Component Products 3

const gatherComponentProducts = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
   
    twiml.redirect("/gatherComponentSales");
  } else if (digit === "2") {
   
    twiml.redirect("/gatherInventoryCapture");
  } else if (digit === "3") {

    twiml.redirect("/gatherComponentNews");
  } else if (digit === "4") {
    
    twiml.redirect("/gatherCustomerSupport");
  }
   else if (digit === "9") {
  
    twiml.redirect("/gatherBilling");

  } else if (digit === "#") {
   
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherCustomSoftwareDevelopment",
      method: "POST",
    });
    twiml.say("audio/Custom Software Development/Custom Software Menu.m4a", {voice: "alice", language: "es-ES"});
  
  } else {
    invalid(twiml)
    twiml.redirect("/gatherCustomSoftwareDevelopment");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};

// News Products 6
const gatherNewsProducts = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
    // Save Newport
    twiml.redirect("/gatherSaveNewport");
  } else if (digit === "2") {
    // Component News
    twiml.redirect("/gatherComponentNews");
  } else if (digit === "3") {
    // Ads
    twiml.redirect("/gatherNewsAds");
  } else if (digit === "9") {
    // Billing
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // Back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherNewsProducts",
      method: "POST",
    });
    twiml.say("audio/News Products/News Main.m4a", {voice: "alice", language: "es-ES"});
  
  } else {
    invalid(twiml)
    twiml.redirect("/gatherNewsProducts");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};

// Warehousing Products 4
const gatherWarehousingProducts = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
    // Warehouse mgmt
    twiml.redirect("/gatherWarehouseMgmt");
  } else if (digit === "2") {
    // Inventory tracking
    twiml.redirect("/gatherInventoryTracking");
  } else if (digit === "3") {
    // Logistics
    twiml.redirect("/gatherLogistics");
  } else if (digit === "9") {
    // Billing
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // Back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherWarehousingProducts",
      method: "POST",
    });
    twiml.say("audio/Warehousing Products/Warehouse Main.m4a", {voice: "alice", language: "es-ES"});
    
  } else {
    invalid(twiml)
    twiml.redirect("/gatherWarehousingProducts");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};

// Credit Products 5
const gatherCreditProducts = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
    // Warehouse mgmt (¿Este audio es correcto? Parece repetido)
    twiml.redirect("/gatherCreditWarehouseMgmt");
  } else if (digit === "2") {
    // Credit Customer Service
    twiml.redirect("/gatherCreditCustomerService");
  } else if (digit === "9") {
    // Billing
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // Back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherCreditProducts",
      method: "POST",
    });
    twiml.say("audio/Credit Products/Credit Products Main.m4a", {voice: "alice", language: "es-ES"});
  
  } else {
    invalid(twiml)
    twiml.redirect("/gatherCreditProducts");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};

// Traffic Tickets 7
const gatherTrafficTickets = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
    // Traffic Ticket
    twiml.redirect("/gatherTrafficTicket");
  } else if (digit === "2") {
    // License Plate
    twiml.redirect("/gatherLicensePlate");
  } else if (digit === "3") {
    // Ads
    twiml.redirect("/gatherTrafficAds");
  } else if (digit === "9") {
    // Billing
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // Back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherTrafficTickets",
      method: "POST",
    });
    twiml.say("audio/Traffic ticket disputes and license plate registration/Traffic Ticket- License Main.m4a", 
              {voice: "alice", language: "es-ES"});
    
  } else {
    invalid(twiml)
    twiml.redirect("/gatherTrafficTickets");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};

// Pet Products 8
const gatherPetProducts = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();

  if (digit === "1") {
    // Register Pet
    twiml.redirect("/gatherRegisterPet");
  } else if (digit === "9") {
    // Billing
    twiml.redirect("/gatherBilling");
  } else if (digit === "#") {
    // back to main menu
    twiml.redirect("/voice");
  } else if (digit === "*") {
    // Repeat menu
    const gather = twiml.gather({
      numDigits: 1,
      action: "/gatherPetProducts",
      method: "POST",
    });
    twiml.say("audio/Pet Products/Pet Products Main.m4a", {voice: "alice", language: "es-ES"});
 
  } else {
    invalid(twiml)
    twiml.redirect("/gatherPetProducts");
  }

  res.type("text/xml");
  res.send(twiml.toString());
};






// Return
const gatherReturn = (req, res) => {
  const digit = req.body.Digits;
  const twiml = new twilio.twiml.VoiceResponse();
  
  // Back to main menu
  twiml.redirect("/voice");
  
  res.type("text/xml");
  res.send(twiml.toString());
};


app.post("/gatherMainMenu", gatherMainMenu);
app.post("/gatherCustomSoftwareDevelopment", gatherCustomSoftwareDevelopment);
app.post("/gatherHealthcareProducts", gatherHealthcareProducts);
app.post("/gatherComponentProducts", gatherComponentProducts);
app.post("/gatherNewsProducts", gatherNewsProducts);
app.post("/gatherWarehousingProducts", gatherWarehousingProducts);
app.post("/gatherCreditProducts", gatherCreditProducts);
app.post("/gatherTrafficTickets", gatherTrafficTickets);
app.post("/gatherPetProducts", gatherPetProducts);
app.post("/gatherBilling", gatherBilling);
app.post("/gatherReturn", gatherReturn);




// 1. Custom Software Development
const gatherWebApp = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Web application selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, webAppNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherMobile = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Mobile application selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, mobileNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherAPIDev = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("API development selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, apiDevNumber);
  res.type("text/xml").send(twiml.toString());
};

// 2. Healthcare Products
const gatherHealthcareCustomerService = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Waiting for a representative for Healthcare Products.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, healthcareRepNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherHealthcareBugs = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("bugs reported for Healthcare Products selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, healthcareBugsNumber);
  res.type("text/xml").send(twiml.toString());
};

// 3. Component Products
const gatherComponentSales = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("ComponentCRM sales selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, componentSalesNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherInventoryCapture = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("InventoryCapture selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, inventoryCaptureNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherComponentNewsComponentProducts = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Customer support for Component Products selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, componentSupportNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherCustomerSupport = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Customer support for Component Products selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, componentSupportNumber);
  res.type("text/xml").send(twiml.toString());
};

// 4. Warehousing Products
const gatherWarehouseMgmt = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Warehouse management systems selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, warehouseMgmtNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherInventoryTracking = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Inventory tracking software selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, inventoryTrackingNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherLogistics = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Logistics solutions selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, logisticsNumber);
  res.type("text/xml").send(twiml.toString());
};

// 5. Credit Products
const gatherCreditWarehouseMgmt = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Credit Products sales selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, creditSalesNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherCreditCustomerService = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Customer service for Credit Products selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, creditServiceNumber);
  res.type("text/xml").send(twiml.toString());
};

// 6. News Products
const gatherSaveNewport = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("SaveNewport selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, saveNewportNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherComponentNews = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Component News selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, componentNewsNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherNewsAds = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("News Ads selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, newsAdsNumber);
  res.type("text/xml").send(twiml.toString());
};

// 7. Traffic Tickets
const gatherTrafficTicket = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Traffic tickets selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, trafficTicketNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherLicensePlate = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("License plates selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, licensePlateNumber);
  res.type("text/xml").send(twiml.toString());
};

const gatherTrafficAds = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Traffic Ads selected.", {voice: "alice", language: "en-US"});
  twiml.dial({
    action: '/handle-dial-call-status',
    timeout: 20,
    waitUrl: '/hold-music'
  }, trafficAdsNumber);
  res.type("text/xml").send(twiml.toString());
};
// 8. Pet Products
const gatherRegisterPet = (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say("Registering an animal as an emotional support animal selected.", {voice: "alice", language: "en-US"});
  
  // Configurar el dial con música de espera y manejo de no respuesta
  twiml.dial({
    action: '/handle-dial-call-status', // URL que maneja el resultado
    timeout: 20, // Tiempo de espera en segundos
    waitUrl: '/hold-music' // URL con música de espera
  }, registerPetNumber);

  res.type("text/xml").send(twiml.toString());
};

// Endpoint para la música de espera (se repite en loop)
app.get('/hold-music', (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  twiml.play({ loop: 0 }, process.env.HOLD_MUSIC_URL); // URL pública de tu música
  res.type("text/xml").send(twiml.toString());
});

// Endpoint to manage the call result

app.post('/handle-dial-call-status', (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  const status = req.body.DialCallStatus;

  if (['no-answer', 'failed'].includes(status)) {
    twiml.play('audios/VM recordings/Unanswered-2.m4a'); // Mensaje inicial
    
    // Configurar voicemail
    twiml.say("Please leave your message after tone. press any number when you finish.", {
      voice: "alice",
      language: "en-US"
    });
    
    twiml.record({
      action: '/handle-recording',
      transcribe: true,
      playBeep: true
    });
    
    twiml.say("Thanks for you message!", {
      voice: "alice",
      language: "en-US"
    });
  }

  res.type("text/xml").send(twiml.toString());
});

// Handle Recording VoiceMail
app.post('/handle-recording', (req, res) => {
  // Save the recordings on a DB
  console.log('Recording recieve:', req.body.RecordingUrl);
  
  const twiml = new twilio.twiml.VoiceResponse();
  res.type("text/xml").send(twiml.toString()); 
});

// Billing 9




app.post("/gatherWebApp", gatherWebApp);
app.post("/gatherMobile", gatherMobile);
app.post("/gatherAPIDev", gatherAPIDev);

// 2. Healthcare Products Submenus
app.post("/gatherHealthcareCustomerService", gatherHealthcareCustomerService);
app.post("/gatherHealthcareBugs", gatherHealthcareBugs);

// 3. component products Submenus
app.post("/gatherComponentSales", gatherComponentSales);
app.post("/gatherInventoryCapture", gatherInventoryCapture);
app.post("/gatherComponentNews", gatherComponentNewsComponentProducts);
app.post("/gatherCustomerSupport", gatherCustomerSupport);
// 4. Warehousing Products Submenus
app.post("/gatherWarehouseMgmt", gatherWarehouseMgmt);
app.post("/gatherInventoryTracking", gatherInventoryTracking);
app.post("/gatherLogistics", gatherLogistics);

// 5. Credit Products Submenus
app.post("/gatherCreditWarehouseMgmt", gatherCreditWarehouseMgmt);
app.post("/gatherCreditCustomerService", gatherCreditCustomerService);

// RUTAS POST PARA NEWS PRODUCTS (Menú 6)
app.post("/gatherSaveNewport", gatherSaveNewport);
app.post("/gatherComponentNews", gatherComponentNews);
app.post("/gatherNewsAds", gatherNewsAds);


// 7. Traffic Tickets Submenus
app.post("/gatherTrafficTicket", gatherTrafficTicket);
app.post("/gatherLicensePlate", gatherLicensePlate);
app.post("/gatherTrafficAds", gatherTrafficAds);

// 8. Pet Products Submenus
app.post("/gatherRegisterPet", gatherRegisterPet);

app.post("/billing", gatherBilling);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server IVR active on Port: ${PORT}`));



