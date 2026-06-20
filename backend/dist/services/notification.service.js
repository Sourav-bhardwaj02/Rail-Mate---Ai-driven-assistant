"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifyUser = void 0;
const notifyUser = async (phone, message) => {
    console.log(`Notification sent to ${phone}`);
    console.log(message);
    return true;
};
exports.notifyUser = notifyUser;
