import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const MiniForm = () => {
  const validationSchema = Yup.object({
    firstname: Yup.string().required("Firstname is required"),
    age: Yup.lazy((value) => {
      if (value && value < 18) {
        return Yup.number()
          .min(13, "Age must be at least 13")
          .max(18, "Age must be under 18")
          .required("Age is required for users under 18");
      } else {
        return Yup.number()
          .min(18, "Age must be at least 18")
          .required("Age is required");
      }
    }),
    email: Yup.string()
      .required("Email is required")
      .matches(
        /^[a-zA-Z0-9._%+-]+@ltimindtree\.com$/,
        "Email must end with @ltimindtree.com"
      ),
    password: Yup.string()
      .required("Password is required")
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters long, include one symbol, one number, and no spaces"
      ),
    confirmPassword: Yup.string()
      .required("Confirm Password is required")
      .oneOf([Yup.ref("password")], "Passwords must match"),
  });

  return (
    <Formik
      initialValues={{
        firstname: "",
        age: "",
        email: "",
        password: "",
        confirmPassword: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values,{resetForm}) => {
        alert(JSON.stringify(values, null, 2));
        resetForm()
      }}
    >
      {({ values }) => (
        <Form>
          <div>
            <label>Firstname:</label>
            <Field type="text" name="firstname" />
            <ErrorMessage name="firstname" component="div" style={{ color: "red" }} />
          </div>

          <div>
            <label>Age:</label>
            <Field type="number" name="age" />
            <ErrorMessage name="age" component="div" style={{ color: "red" }} />
          </div>
          <div>
            <label>Email:</label>
            <Field type="text" name="email" />
            <ErrorMessage name="email" component="div" style={{ color: "red" }} />
          </div>
          <div>
            <label>Password:</label>
            <Field type="password" name="password" />
            <ErrorMessage name="password" component="div" style={{ color: "red" }} />
          </div>
          <div>
            <label>Confirm Password:</label>
            <Field type="password" name="confirmPassword" />
            <ErrorMessage
              name="confirmPassword"
              component="div"
              style={{ color: "red" }}
            />
          </div>
          <button type="submit">Submit</button>
        </Form>
      )}
    </Formik>
  );
};

export default MiniForm;
