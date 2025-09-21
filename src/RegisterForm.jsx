import React, { useState, useEffect, useRef } from 'react';
import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBCard,
    MDBCardBody,
    MDBCardImage,
    MDBInput,
    MDBIcon,
} from 'mdb-react-ui-kit';
import posterImage from './Poster.jpg'; 
import axios from 'axios';

function RegisterForm() {
    const [phoneNo, setPhoneNo] = useState('')
    const [registered, setRegistered] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [data, setData] = useState([]);
    const [confirmData, setConfirmData] = useState(null)
    const intervalRef = useRef(null);
    const startCountdown = () => {
        setTimeLeft(7);  
        setIsActive(true); 
    };
 
    const stopCountdown = () => {
        setIsActive(true);
        clearInterval(intervalRef.current);
    };

    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.get(process.env.REACT_APP_API_URL + '/api/v1/Users');
            setData(response.data);
            // console.log(data)
          } catch (err) {
            console.log(err);
          } finally {
           
          }
        };

        fetchData();
      }, []);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000); // Update every second
        } else if (timeLeft === 0 && isActive) {
            // Countdown finished
            setIsActive(false);
            clearInterval(intervalRef.current);
            // You can add a callback here for when the countdown completes
            //   alert('Countdown Finished!');
            setRegistered(false);
            setPhoneNo('')
        }

        // Cleanup function to clear the interval when the component unmounts or isActive changes
        return () => clearInterval(intervalRef.current);
    }, [timeLeft, isActive]);

    function handleInputPhone(e){
        const {value} = e.target;
        const numericValue = value.replace(/\D/g, '').slice(0, 10); // Max 10 digits
        setPhoneNo(numericValue); 
    }
 
     
    async function register(){
        const foundItem = data.find(item => item.phoneNo === phoneNo);
        if (foundItem) {
            try {
                const payload = {userId: foundItem.id, registered: true}
                const response = await axios.post(process.env.REACT_APP_API_URL + '/api/v1/Users/Register', payload); 
                foundItem.registerTime = response.data.registerTime;
                setConfirmData(foundItem);
                setRegistered(true);
            } catch (err) {
                console.log(err);
            } finally {
            
            } 
        }else{
            setRegistered(false);
            startCountdown();
        }
        
    }
    function renderSwitch(){
        if (registered) {
            return <>
                <h6 className='text-success'>ลงทะเบียนเรียบร้อยแล้ว</h6>
                <h6 className='text-success'>ยินดีต้อนรับเข้างาน</h6>
                <h6 className='text-success'>คุณ {confirmData.name}</h6>
                {confirmData.follower !== '' && <h6 className='text-success'>ผู้ติดตาม {confirmData.follower}</h6>}
                <h6 className='text-success'>เบอร์โทร {confirmData.phoneNo}</h6>
                <h6 className='text-success'>เวลาลงทะเบียน {confirmData.registerTime.replace('T', ' ')}</h6> 
            </>
        } else {
            return <>
                <h6 className='text-danger'>ไม่พบข้อมูลการลงทะเบียน</h6>
                <h6 className='text-danger'>เบอร์โทร {phoneNo}</h6>
                <h6 className='text-danger'>ลองใหม่อีกครั้ง</h6>
                <h6 className='text-primary'>{timeLeft}</h6>
            </>
        }
    }
    return (
        <MDBContainer fluid>
            <MDBCard className='text-black m-5' style={{ borderRadius: '25px' }}>
                <MDBCardBody>
                    <MDBRow>
                        <MDBCol md='10' lg='6' className='order-2 order-lg-1 d-flex flex-column align-items-center'>

                            <p className="text-primary text-center h4 fw-bold mb-4 mx-1 mx-md-4 mt-4">ลงทะเบียนเข้างาน</p>

                            {
                                timeLeft > 0 || registered?
                                    (
                                        renderSwitch()
                            )
                            :
                            (
                            <>
                                <div className="d-flex flex-row align-items-center mb-4 ">
                                    <MDBIcon fas icon="mobile-alt me-3" size='lg' />
                                    <MDBInput
                                        label='เบอร์มือถือ'
                                        id='phoneNo'
                                        type='text' 
                                        className='w-100'
                                        autoFocus={true}
                                        onChange={handleInputPhone}
                                        value={phoneNo}
                                    />
                                </div>

                                <MDBBtn
                                    className='mb-4'
                                    rounded
                                    color='info'
                                    size='lg'
                                    onClick={async () => {
                                        register();
                                    }}>
                                    &nbsp; &nbsp; ยืนยัน &nbsp; &nbsp;
                                </MDBBtn>  
                            </>

                            )
                            }

                        </MDBCol>

                        <MDBCol md='8' lg='5' className='order-1 order-lg-2 d-flex align-items-center'>
                            <MDBCardImage src={posterImage} fluid />
                        </MDBCol>

                    </MDBRow>
                </MDBCardBody>
            </MDBCard>



            <link
                href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://use.fontawesome.com/releases/v5.15.1/css/all.css"
                rel="stylesheet"
            />
        </MDBContainer>
    );
}

export default RegisterForm;