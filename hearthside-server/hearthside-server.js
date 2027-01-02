const http = require('node:http');
// const https = require('node:https');
const fs = require('node:fs');
const text  = require('node:stream/consumers');
const path = require('node:path');

const hostname = '0.0.0.0';
const port = 3000;
var groupIDs = [];
var lastGroupNumber = 0;

// const options = {
//   key: fs.readFileSync('key.pem'),
//   cert: fs.readFileSync('cert.pem'),
// };

// const server = https.createServer(options, (req, res) => {
const server = http.createServer(async(req, res) => {
  responsemessage = '';
  if (req.method == "GET") {
    //Interpret message
    responsemessage = ProcessRequest(req);
  } else if (req.method === "POST" && req.url === "/newgroup") { // could be header, not url
    responsemessage = ProcessNewGroupRequest(req)

  }
  else if (req.method === "POST") {
    responsemessage = ProcessData(req);
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end(responsemessage);
});

server.listen(port, hostname, () => {
  console.log(`Server running at https://${hostname}:${port}/`);
});

async function ProcessNewGroupRequest(request){
  let bodystr = await text(request); // body should be a string?
  let bodyjson = JSON.parse(bodystr);
  //TODO: if bodyjson.uid is in the Users file AND the server PW and user PW hashes match




}



function ProcessData(newdata) // Do we want to make these functions asynchronous?
{
  responsemessage = 'Data recieved.';
  console.log('\nData Recieved:');
  for (let i = 0; i < newdata.rawHeaders.length; i += 2) {
    console.log(`${newdata.rawHeaders[i]}: ${newdata.rawHeaders[i + 1]}`);
  }
  return responsemessage;
}

// A function to provide hub information to a client
function ProcessRequest(newrequest) {
  responsemessage = 'Request recieved.';
  console.log('\nRequest Recieved:');
  for (let i = 0; i < newrequest.rawHeaders.length; i += 2) {
    console.log(`${newrequest.rawHeaders[i]}: ${newrequest.rawHeaders[i + 1]}`);
  }
  // We should define two headers: one for the message subtype, i.e. the type of data being sent or requested
  // Another would store the ID of group.


  
  //tmp for testing
  //-----------------------
  listGroups()
  responsemessage = 'IP: ' + getClientIp(newrequest) + '\nGroups: ' + groupIDs + 'nLast group' + lastGroupNumber;
  //-----------------------

  //only for test purposes:


  return responsemessage;
}


function SendMessage(client, message) {

}




function getClientIp(req) { // **AI generated function**
  // Render populates true-client-ip and cf-connecting-ip via its edge proxy
  const trueClientIp = req.headers['true-client-ip'] || req.headers['cf-connecting-ip'];
  if (trueClientIp) return trueClientIp.trim();

  // Fallback to the first entry in x-forwarded-for
  const forwardedFor = req.headers['x-forwarded-for'];
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }

  return req.socket.remoteAddress;
}


function listGroups() { // A function to read all the group JSON files,
  // and set lastGroupID based on the largest one.
  let filenames = fs.readdirSync(path.join(__dirname,'/groups'));
  console.log("n\Filenames in directory:");
  tempHighestGroup = 0;
  tempID = 0;
  groupIDs = [];
  filenames.forEach((file) => {
    tempID = parseInt(file);
    if(tempID > tempHighestGroup){
      tempHighestGroup = tempID;
    }
    groupIDs.push(tempID);
  })
  if (tempHighestGroup > lastGroupNumber) {
    lastGroupNumber = tempHighestGroup;
  }

}