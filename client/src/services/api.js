import axios from 'axios';
import {serverUrl} from '../App';
import { setUserData , setLoading} from '../redux/userSlice';


export const getCurrentUser = async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const result = await axios.get(serverUrl + '/api/user/currentuser', { withCredentials: true });
     
        dispatch(setUserData(result.data));
    }
    catch(error){
        console.log(error);
        dispatch(setUserData(null));
    }finally{
        dispatch(setLoading(false));
    }
}
export const generateNotes = async (payload) => {
    try{
          const token = localStorage.getItem("token"); 
const result = await axios.post(serverUrl + "/api/notes/generate-notes",payload,
    {withCredentials: true}
)
console.log(result.data)
return result.data;
    }
    catch(error){
throw error;
    }
}