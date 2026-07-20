const os = require('os')
// info about curuser
const user = os.userInfo()
console.log(user)
// system uptime in sec
console.log(`the system up tim is ${os.uptime}sec`)

const curros = {
    name:os.type(),
    release:os.release(),
    totalmem:os.totalmem(),
    freemem : os.freemem(),
}
console.log(curros)