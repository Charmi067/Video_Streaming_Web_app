const express= require('express');
const router = express.Router();
const controller = require('../controllers/subscriptioncontroller');
// console.log(controller);
const { subscribedTo ,unsubscribedTo,getsubscribers,getsubscribedUsers} = require('../controllers/subscriptioncontroller');
const {jwtauthmiddleware} = require('../middleware/authmiddleware')
//console.log(jwtauthmiddleware);
router.post('/:id/subscribe', jwtauthmiddleware, subscribedTo);
router.post('/:id/unsubscribe', jwtauthmiddleware, unsubscribedTo);
router.get('/getsubscribers',jwtauthmiddleware,getsubscribers)
router.get('/subsccribedusers',jwtauthmiddleware,getsubscribedUsers)
module.exports=router;
