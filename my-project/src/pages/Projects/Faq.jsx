import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";

const Faq = () => {
    const [fetchdata, setfetchdata] = useState([]);

    useEffect(() => {

        fetch("/Faqdata.json")
            .then((res) => res.json())
            .then((data) => {
                console.log(`Fteched data's ${data}`);
                console.log("Number of FAQ items:", data.length);

                setfetchdata(data); // stored the data into the usestate
            })
            .catch((err) => console.log(err.message))
    }, []);


    const [activeIndex , setActiveIndex] = useState(null);
    const toggleAnswer = (index)=>{
        setActiveIndex(activeIndex === index ? null : index);
    };


    return (
        <>

 <div className="max-w-6xl mx-auto p-6 ">
      <h2 className="text-3xl font-medium text-gray-700  mb-6 text-center mt-6">Frequently Asked Questions</h2>

      {fetchdata.length > 0 ? (
        fetchdata.map((item, index) => (
          <div
            key={index}
            onClick={() => toggleAnswer(index)}
            className="border rounded-2xl mb-3 p-4 cursor-pointer bg-white shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-center">
              <h5 className="font-semibold text-lg">{item.question}</h5>
              <motion.span
                animate={{ rotate: activeIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-gray-600"
              >
                ▼
              </motion.span>
            </div>

            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-gray-600 mt-3">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No data to show</p>
      )}
    </div>
  

        </>
    );
}

export default Faq;