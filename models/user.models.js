const mongoose = require('mongoose');
const UserSchema = mongoose.Schema({
    name: {type: String, require: true},
    lastName:{type: String, require: true},
    nickName:{type: String, require: true, unique: true},
    email:{type: String, require: true, unique: true},
    password: {type: String, require: true},
    status: {type: Boolean, default: true}
});
const User = mongoose.model('User', UserSchema);

module.exports = User;
