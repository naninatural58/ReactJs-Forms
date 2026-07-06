import { ErrorMessage, Field, FieldArray, Form, Formik } from 'formik'
import React from 'react'
import * as yup from 'yup'

function FormValidation() {
    const initial={
        fName:'',
        sName:'',
        age:'',
        gender:'',
        skills:[],
        country:''
    }
    const validation=yup.object({
        fName:yup.string().required("Field Required"),
        sName:yup.string().required("Field Required"),
        age:yup.number().required("Field Required"),
        skills:yup.array().min(4,"Min 4 skills are required").required("Skills Field required"),
        country:yup.string().required("Select Country")
    })
  return (
    <div>
      <Formik initialValues={initial}
      validationSchema={validation}
      onSubmit={(val,{resetForm})=>{
        console.log(val);
        resetForm()
      }}>
        {({values})=>(
            <Form>
                <dt>FirstName</dt>
                <dd><Field type="text" name='fName'/></dd>
                <dd className='text-danger'><ErrorMessage  name='fName'/></dd>
                <dt>SecondName</dt>
                <dd><Field type="text" name='sName'/></dd>
                <dd className='text-danger'><ErrorMessage  name='sName'/></dd>
                <dt>Age</dt>
                <dd><Field type="text" name='age'/></dd>
                <dd className='text-danger'><ErrorMessage  name='age'/></dd>
                <dt>Gender</dt>
                <dd><Field type='radio' value='Male' name="gender"/>Male</dd>
                <dd><Field type='radio' value='Female' name="gender"/>Female</dd>
                <dd><Field type='radio' value='Others' name="gender"/>Others</dd>
                <dd className='text-danger'><ErrorMessage  name='gender'/></dd>
                <dt>Skills</dt>
                <dd><Field type="checkbox" name="skills" value="React"/>React</dd>
                <dd><Field type="checkbox" name="skills" value="JavaScript"/>JavaScript</dd>
                <dd><Field type="checkbox" name="skills" value="Html5"/>Html5</dd>
                <dd><Field type="checkbox" name="skills" value="Css3"/>Css3</dd>
                <dd><Field type="checkbox" name="skills" value="SQL"/>SQL</dd>
                <dd><Field type="checkbox" name="skills" value="NodeJs"/>NodeJs</dd>
                <dd><Field type="checkbox" name="skills" value="Express.js"/>Express.Js</dd>
                <dd><Field type="checkbox" name="skills" value="MongoDb"/>MongoDb</dd>
                <dd className='text-danger'><ErrorMessage name='skills'/></dd>
                <dt>Country</dt>
                <dd>
                  <Field as="select" name="country">
                      <option value="">Select Country</option>
                      <option value="India">India</option>
                      <option value="Russia">Russia</option>
                      <option value="Italy">Italy</option>
                      <option value="Japan">Japan</option>
                  </Field>
                </dd>
                <dd className='text-danger'><ErrorMessage name='country'/></dd>
                <button type='submit'>Submit</button>
                <button type='reset'>Cancel</button>
            </Form>
        )}
      </Formik>
    </div>
  )
}

export default FormValidation
