const http = require('node:http');
// const https = require('node:https');
const fs = require('node:fs');

const hostname = '0.0.0.0';
const port = 3000;

// const options = {
//   key: fs.readFileSync('key.pem'),
//   cert: fs.readFileSync('cert.pem'),
// };

// const server = https.createServer(options, (req, res) => {
const server = http.createServer((req, res) => {
  responsemessage = '';
  if (req.method == "GET") {
    //Interpret message
    responsemessage = ProcessRequest(req);
  } else if (req.method == "POST") {
    //Interpret message
    responsemessage = ProcessData(req);
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end(responsemessage);
});

server.listen(port, hostname, () => {
  console.log(`Server running at https://${hostname}:${port}/`);
});

function ProcessData(newdata) // Do we want to make these functions asynchronous?
{
  responsemessage = 'Data recieved.';
  console.log('\nData Recieved:');
  for (let i = 0; i < newdata.rawHeaders.length; i += 2) {
    console.log(`${newdata.rawHeaders[i]}: ${newdata.rawHeaders[i + 1]}`);
  }
  return responsemessage;
}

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
  responsemessage = getClientIp(newrequest);
  //-----------------------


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