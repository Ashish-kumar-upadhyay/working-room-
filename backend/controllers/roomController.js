const Room = require("../models/Room");

exports.getRooms = async (req, res) => {

  try {

    const rooms = await Room.find();

    res.json(rooms);

  } catch (error) {

    res.status(500).json(error);

  }

};


exports.createRoom = async (req, res) => {

  try {

    const room = new Room(req.body);

    await room.save();

    res.json(room);

  } catch (error) {

    res.status(500).json(error);

  }

};