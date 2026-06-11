export const validate = (schema) => {
  return (req, res, next) => {
    let { error } = schema.validate(
      { ...req.body, ...req.params },
      { abortEarly: false },
    );
    if (!error) {
      next();
    } else {
      let errMsg = [];
      error.details.forEach((value) => {
        errMsg.push(value.message);
      });
      res.json(errMsg);
    }
  };
};
