const codersModel = require("../model/coders.model");

const createCoder = async (req, res) => {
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

module.exports = createCoder;
