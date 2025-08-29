
export const getDoctor =()=>{
    const localDoc = localStorage.getItem('appointment')

    if(localDoc) {
      return JSON.parse(localDoc)
    }

    else{
      return []
    }
}


export const addDoctor=(bookedDoctor)=>{

const bookedDocArray = getDoctor()


const isExist = bookedDocArray.find(doc => doc.id === bookedDoctor.id)

if(isExist) {
  return "one"
}

else{
    bookedDocArray.push(bookedDoctor)
    localStorage.setItem('appointment', JSON.stringify(bookedDocArray))
    return "zero"
    
}



}

export const removeDoc = (id) => {
    const currentDoc = getDoctor()
    const remainDoc = currentDoc.filter(rmDoc => rmDoc.id !== id)
    localStorage.setItem('appointment', JSON.stringify(remainDoc))
}