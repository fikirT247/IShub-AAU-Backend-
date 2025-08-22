const fs = require('fs');


const fileContent = fs.readFileSync('users.txt', 'utf-8');


const lines = fileContent.trim().split('\n');

let totalUsers = 0;
let validUsers = [];
let invalidUsers = [];


for (let line of lines) {
  totalUsers++;

  
  line = line.trim();

  
  const parts = line.split(' ');
  const phone = parts.pop();
  const email = parts.pop();
  const name = parts.join(' ');

  let errors = [];

  if (!email.includes('@')) {
    errors.push('Missing @ in email');
  }

  if (!phone.startsWith('+')) {
    errors.push('Phone number must start with +');
  }



  if (errors.length === 0) {
   
    validUsers.push(`(${name}) ${email} ${phone}`);
  } else {
   
    invalidUsers.push({ line, errors });
  }
}




if (invalidUsers.length > 0) {
  console.log('\nInvalid Users List:\n');
  invalidUsers.forEach(u => {
    console.log(` ${u.line}`);
    console.log(`   Reasons: ${u.errors.join(', ')}`);
  });
}


fs.writeFileSync('validUsers.txt', validUsers.join('\n'));
console.log('\n Valid users saved to validUsers.txt');

console.log('\n--- User Validation Report ---');
console.log(`Total users: ${totalUsers}`);
console.log(`Valid users: ${validUsers.length}`);
console.log(`Invalid users: ${invalidUsers.length}`);
console.log('------------------------------');
