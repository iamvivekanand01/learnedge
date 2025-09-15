// import { FaCheck } from "react-icons/fa"
// import { useSelector } from "react-redux"

// import CourseBuilderForm from "./CourseBuilder/CourseBuilderForm"
// import CourseInformationForm from "./CourseInformation/CourseInformationForm"
// import PublishCourse from "./PublishCourse"

// export default function RenderSteps() {
//   const { step } = useSelector((state) => state.course)

//   const steps = [
//     { id: 1, title: "Course Information" },
//     { id: 2, title: "Course Builder" },
//     { id: 3, title: "Publish" },
//   ]

//   const progressPercent = ((step - 1) / (steps.length - 1)) * 100

//   return (
//     <>
//       {/* Stepper */}
//       <div className="relative mb-12 flex w-full justify-between items-center">
//         {/* Background Gradient Line */}
//         <div className="absolute top-1/2 left-0 w-full h-2 -translate-y-1/2 bg-gradient-to-r from-richblack-700 to-richblack-700 rounded-full"></div>

//         {/* Animated Gradient Progress */}
//         <div
//           className="absolute top-1/2 left-0 h-2 -translate-y-1/2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-200 transition-all duration-700"
//           style={{ width: `${progressPercent}%` }}
//         ></div>

//         {/* Step Circles */}
//         {steps.map((item) => (
//           <div key={item.id} className="relative z-10 flex flex-col items-center">
//             <button
//               className={`flex items-center justify-center rounded-full border-2 transition-all duration-500
//                 ${
//                   step === item.id
//                     ? "h-14 w-14 border-yellow-400 bg-yellow-600 text-yellow-50 shadow-xl"
//                     : step > item.id
//                     ? "h-12 w-12 border-yellow-400 bg-yellow-400 text-richblack-900"
//                     : "h-10 w-10 border-richblack-600 bg-richblack-800 text-richblack-500"
//                 }`}
//             >
//               {step > item.id ? <FaCheck className="text-lg" /> : item.id}
//             </button>
//             <p
//               className={`mt-3 text-sm font-semibold transition-all duration-300 
//                 ${step >= item.id ? "text-richblack-5" : "text-richblack-500"} 
//                 ${step === item.id ? "animate-bounce" : ""}
//               `}
//             >
//               {item.title}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Render Step Form */}
//       {step === 1 && <CourseInformationForm />}
//       {step === 2 && <CourseBuilderForm />}
//       {step === 3 && <PublishCourse />}
//     </>
//   )
// }



import { FaCheck } from "react-icons/fa"
import { useSelector } from "react-redux"

import CourseBuilderForm from "./CourseBuilder/CourseBuilderForm"
import CourseInformationForm from "./CourseInformation/CourseInformationForm"
import PublishCourse from "./PublishCourse"

export default function RenderSteps() {
  const { step } = useSelector((state) => state.course)

  const steps = [
    {
      id: 1,
      title: "Course Information",
    },
    {
      id: 2,
      title: "Course Builder",
    },
    {
      id: 3,
      title: "Publish",
    },
  ]

  return (
    <>
      <div className="relative mb-2 flex w-full justify-center">
        {steps.map((item) => (
          <>
            <div
              className="flex flex-col items-center "
              key={item.id}
            >
              <button
                className={`grid cursor-default aspect-square w-[34px] place-items-center rounded-full border-[1px] ${
                  step === item.id
                    ? "border-yellow-50 bg-yellow-900 text-yellow-50"
                    : "border-richblack-700 bg-richblack-800 text-richblack-300"
                } ${step > item.id && "bg-yellow-50 text-yellow-50"}} `}
              >
                {step > item.id ? (
                  <FaCheck className="font-bold text-richblack-900" />
                ) : (
                  item.id
                )}
              </button>
              
            </div>
            {item.id !== steps.length && (
              <>
                <div
                  className={`h-[calc(34px/2)] w-[33%]  border-dashed border-b-2 ${
                  step > item.id  ? "border-yellow-50" : "border-richblack-500"
                } `}
                ></div>
              </>
            )}
          </>
        ))}
      </div>

      <div className="relative mb-16 flex w-full select-none justify-between">
        {steps.map((item) => (
          <>
            <div
              className="flex min-w-[130px] flex-col items-center gap-y-2"
              key={item.id}
            >
              
              <p
                className={`text-sm ${
                  step >= item.id ? "text-richblack-5" : "text-richblack-500"
                }`}
              >
                {item.title}
              </p>
            </div>
            
          </>
        ))}
      </div>
      {/* Render specific component based on current step */}
      {step === 1 && <CourseInformationForm />}
      {step === 2 && <CourseBuilderForm />}
      {step === 3 && <PublishCourse />}
    </>
  )
}
