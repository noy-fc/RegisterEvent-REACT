import axios from 'axios';
import { useEffect, useState } from 'react';
 
function UserList() {
    const [data, setData] = useState([])
    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.get(process.env.REACT_APP_API_URL + '/api/v1/Users');
            setData(response.data);
            console.log(data)
          } catch (err) {
            console.log(err);
          } finally {
           
          }
        };

        fetchData();
      }, []);

    return (
        <div className="container-fluid"> 
            <table className="table align-middle mb-0 bg-white">
                <thead className="bg-light">
                    <tr>
                        <th>ชื่อ-นามสกุล</th>
                        <th>ผู้ติดตาม</th>
                        <th>เบอร์โทร</th>
                        <th>เวลาลงทะเบียน</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data && data.length > 0 && data.map(item => {
                            return <>
                                <tr key={item.id}>
                                    <td className="">{item.name}</td>
                                    <td className="">{item.follower}</td>
                                    <td className="">{item.phoneNo}</td>
                                    {
                                        item.registerTime ? <td>
                                        <span class="badge badge-success rounded-pill d-inline">{item.registerTime}</span>
                                    </td> : <td></td>
                                    }
                                    
                                </tr>
                            </>
                        })
                    }
                </tbody>
            </table>
        </div>
    );
}

export default UserList;