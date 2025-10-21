//rfc, rfce, rafc, rafce
import DtiHeader from "./../components/DtiHeader";
import { useEffect, useState } from "react";

export default function DtiPage01() {
  //สร้าง state เพื่อจัดการกับข้อมูใน component
  const [money, setMoney] = useState('');
  const [people, setPeople] = useState('');
  const [moneyShare, setMoneyShare] = useState('0.00');

  const calMoneyShare = () => {
    //คำนวณพร้อมกบกำหนดค่าให้กับ moneyShare
    if (money == '' || people == '' || people == '0') {
      setMoneyShare('0.00');
      return;
    }
    let moneyInput = parseFloat(money);
    let peopleInput = parseInt(people);
    let result = moneyInput / peopleInput;
    // setMoneyShare(result.toFixed(2));
    setMoneyShare(result.toLocaleString("th-TH" ,
        {minimumFractionDigits: 2, maximumFractionDigits: 2}));
  }

  useEffect(() => {
    //จะทำงานตอน Component หนึ่งๆ เริ่มทำงาน กบทุกครังที่ค่าตัวแปรที่อยู่ใน [] มีการเปลี่ยนแปลง
    calMoneyShare();
  }, [money, people]);
  

  const handleInputPeople = (e) => {
    setPeople(e.target.value);
  }

  const handleCalMoneyShareClicl = () => {
    //validate
    if(money=='' || people==''){
      alert('กรุณาตรวจสอบการป้อนจำนวนเงินและจำนวนคน');
      return;
    }

    if(people <= 0){
      alert('จำนวนคนต้องมากกว่า 0');
      return;
    }

    // let moneyInput = parseFloat(money);
    // let peopleInput = parseInt(people);
    // let result = moneyInput / peopleInput;
    // setMoneyShare(result.toFixed(2));
  }

  return (
    <div>
      <DtiHeader title="DTI PAGE A" detail="HELLO >>" />
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        Money Shere v.1.0
      </div>

      <div className="mt-10 w-8/12 mx-auto border-2 border-gray-300 p-8 shadow-lg rounded-xl flex flex-col">
        <label>ป้อนเงิน</label>
        <input value={money} placeholder="0.00"
                onChange={(e) => setMoney(e.target.value)}
                type="number" className="border border-gray-400 p-2 mt-2 mb-5" name="" id="" />
        <label>ป้อนคน</label>
        <input value={people} placeholder="0"
                onChange={(e) => setPeople(e.target.value)}
                type="number" className="border border-gray-400 p-2 mt-2 mb-5" name="" id="" />

        <button onClick={handleCalMoneyShareClicl}
                className="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded">
          คำนวณ
        </button>

        <div className="mt-5 text-center">
          หารกันคนละ
          <span className="mx-5 text-2xl text-red-600 font-bold">
            {moneyShare}
          </span>
          บาท
        </div>
      </div>
    </div>
  );
}
