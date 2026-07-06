import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const LazyValid = () => {
  // Define the validation schema using Yup.lazy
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
  });

  return (
    <Formik
      initialValues={{
        firstname: "",
        age: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        alert(JSON.stringify(values, null, 2));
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

          <button type="submit">Submit</button>
        </Form>
      )}
    </Formik>
  );
};

export default LazyValid;
