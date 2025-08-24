const codersModel = require("../model/coders.model");

exports.createCoder = async (req, res) => {
  try {
    const { name, email, techStack, jobType } = req.body;
    console.log("Req.body ---->", req.body);

    //1st option-
    // const resData = await codersModel.create({
    //   name,
    //   email,
    //   techStack,
    //   jobType,
    // });
    // console.log("resData: ", resData);
    //  res.status(201).send(resData);

    //2nd option-
    const coder = new codersModel({ name, email, techStack, jobType });
    console.log("coderModel---->", coder);

    const resData = await coder.save();
    res.status(201).send(resData);
  } catch (err) {
    console.log(`Error during coder creating ${err}`);
    res.status(500).send({
      message: "Error occur during Coder creating",
    });
  }
};

exports.getCoders = async (req, res) => {
  try {
    const response = await codersModel.find();
    res.status(200).json(response);
  } catch (err) {
    console.log("Error during fetching", err);
    res.status(404).send({
      messsage: "Error during fetching the coders.",
    });
  }
};
