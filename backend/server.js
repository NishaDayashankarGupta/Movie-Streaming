const express = require('express')
const cors = require('cors')
// import offers from './offer.js'
const offers = require('./offer.js')
const whoWeAre = require('./whoweare.js')
const team = require('./team.js')

const app = express()

app.use(cors())
app.use('/images', express.static('public/images'))

// offer
app.get('/api/offers', (req, res)=>{
    res.json(offers)
})

// who we are
app.get('/api/whoweare', (req,res)=>{
    res.json(whoWeAre)
})

// team

app.use('/api/team', (req,res)=>{
    res.json(team)
})

app.listen('8000', ()=> 
    console.log('server rnnning on 8000')
)