import { ErrorMessage, Field, Form, Formik } from 'formik'
import React from 'react'
import { v4 as uuidv4} from 'uuid'
import * as Yup from 'yup'
const FormTwo = () => {
    const initialValues={
        uniuqId:uuidv4(),
        uId:'',
        uFname:'',
        uSname:'',
        uGender:'',
        uEmail:'',
        uAge:'',
        uMobile:'',
        uPassword:'',
        uConfirmPassword:'',
        aditionalInfoFlag:false,
        aditionalInfo:'',
        acceptTermsAndConditions:false,
    }
    
    const validationSchema=Yup.object({
        uId:Yup.string().required('Field Required').min(6,'Min 6 Characters Required'),
        uFname:Yup.string().required("Field Required").min(6,'Min 6 Characters Required'),
        uSname:Yup.string().required("Field Required").min(6,'Min 6 Characters Required'),
        uGender:Yup.string().required("Choose Gender"),
        uEmail:Yup.string().email().required("Field Required"),
        uAge: Yup.number().positive("Age must be positive").integer("Age must be integer").required("Field Required"),
        uMobile:Yup.number().required("Field Required"),
        uPassword:Yup.string().required("Field Required ").min(6,'Min 6 Char Required'),
        uConfirmPassword:Yup.string().required('Field Required').min(6,'Min 6 Char Required')
        .oneOf([Yup.ref('uPassword')],'Password Must Match'),
        acceptTermsAndConditions:Yup.boolean()
        .oneOf([true],'Please Accept the Terms and Conditions'),
        aditionalInfoFlag:Yup.boolean().oneOf([true],'Accept Privacy and Polacy'),
        // aditionalInfo:Yup.string().when('aditionalInfoFlag',{
        //   is:true,
        //   then:Yup.string().required("Field Required")
        // })
    })
  return (
    <div>
      <Formik initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(val,{resetForm})=>{
        console.log(val);
        const finalData={
          ...val,
          uAge:Number(val.uAge),
          uMobile:Number(val.uMobile)
        }
        console.log(finalData);
        resetForm();
      }}>
        {({values})=>(
            <Form>
              {/* {console.log(values)} */}
                <dt>UserId</dt>
                <dd><Field type="text" name="uId"/></dd>
                <dd className='text-danger'><ErrorMessage name='uId'/></dd>
                <dt>FirstName</dt>
                <dd><Field type="text" name="uFname"/></dd>
                <dd className='text-danger'><ErrorMessage name='uFname'/></dd>
                <dt>SecondName</dt>
                <dd><Field type="text" name="uSname"/></dd>
                <dd className='text-danger'><ErrorMessage name='uSname'/></dd>
                <dt>Gender</dt>
                <dd><Field type="radio" name="uGender" value={'Male'}/>Male</dd>
                <dd><Field type="radio" name="uGender" value={'Female'}/>Female</dd>
                <dd><Field type="radio" name="uGender" value={'Others'}/>Others</dd>
                <dd className='text-danger'><ErrorMessage name='uGender'/></dd>
                <dt>Email</dt>
                <dd><Field type="email" name="uEmail"/></dd>
                <dd className='text-danger'><ErrorMessage name='uEmail'/></dd>
                <dt>Age</dt>
                <dd><Field type="text" name="uAge"/></dd>
                <dd className='text-danger'><ErrorMessage name='uAge'/></dd>
                <dt>Mobile</dt>
                <dd><Field type="number" name="uMobile"/></dd>
                <dd className='text-danger'><ErrorMessage name='uMobile'/></dd>
                <dt>Password</dt>
                <dd><Field type="password" name="uPassword"/></dd>
                <dd className='text-danger'><ErrorMessage name='uPassword'/></dd>
                <dt>Confirm Password</dt>
                <dd><Field type="password" name="uConfirmPassword"/></dd>
                <dd className='text-danger'><ErrorMessage name='uConfirmPassword'/></dd>
                <p><Field type="checkbox" name="aditionalInfoFlag"/>aditionalInfoFlag</p>
                {values.aditionalInfoFlag && (
                  <div>
                    <dd><Field as="textarea" name="aditionalInfo" /></dd>
                    <dd className='text-danger'><ErrorMessage name='aditionalInfo'/></dd>
                  </div>
                )}
                
                <p><Field type="checkbox" name="acceptTermsAndConditions"/>Accept Terms and Conditions</p>
                <dd className='text-danger'><ErrorMessage name='acceptTermsAndConditions'/></dd>
                <button type='submit'>Submit</button>
                <button type='reset'>Cancel</button>
            </Form>
        )}
      </Formik>
    </div>
  )
}

export default FormTwo
