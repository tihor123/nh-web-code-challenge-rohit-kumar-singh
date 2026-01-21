import { useEffect, useRef, useState } from 'react';
import './App.css'

import type { Routes } from './types';

import { findDistance_v2 } from './utils/findDistance'
import { fetchAddress } from './utils/getAddress';

function App() {
  const ref = useRef<HTMLInputElement>(null);
  const [err, setError] = useState("");
  const [address, setAddress] = useState<string>("");
  const [optimalClinic, setOptimalClinic] = useState<Routes[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!address) {
      setOptimalClinic([]);
    }
  }, [address])

  const findMinimumDistance = async () => {
    setLoading(true);
    try {
      if (!address) {
        setError("Address is required*");
        return;
      }
      const coordinates = await fetchAddress(address);
      if (coordinates) {
        const clinician = findDistance_v2(coordinates[0], coordinates[1], ref.current?.checked);
        setOptimalClinic(clinician)
      } else {
        setError("Could not fetch cordinates of the address")
      }
    } catch (err) {
      console.log(err);
      setError("Could not fetch cordinates of the address")
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(() => "");
    setAddress(e.target.value);
  }

  return (
    <>
      <div className='container'>
        <div className='card'>
          <div className='form-content'>
            <label className='header'>Address</label>
            <input type='text' placeholder='Enter your full address' onChange={handleChange} value={address} />
            {err && <p>{err}</p>}
          </div>
          <div className='form-content center-vertically'>
            <label><input type='checkbox' ref={ref} /><span>Lab Drop-off Required</span></label>
          </div>
          <div className='btn-container'>
            <button onClick={findMinimumDistance}>Find Optimal Clinician</button>
          </div>
        </div>
        {loading && <div className='top-space'>Loading...</div>}
        {
          !loading && optimalClinic && optimalClinic.length > 0 &&
          (<div className='clinician-container'>
            <div className='header-font top-space'>Nearest Labs</div>
            {optimalClinic.map((item: Routes) => (
              <div className='child-card top-space' style={{ width: '100%' }} key={item.name}>
                <div className='center-vertically'>
                  <div className='best-clinician full-width'>{item.name}</div>
                  <div className='full-width'>{item.distance.toFixed(2)} Miles</div>
                </div>
              </div>
            ))}
          </div>)
        }
      </div>
    </>
  )
}

export default App
