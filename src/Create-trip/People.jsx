export const SelectPeople=[
{
    id:1,
    title:"Just Me",
    disc:"A sole travels in exploration",
    icon:"🧔🏻",
    people:"1 person"
},
{
    id:2,
    title:"A Couple",
    disc:"Two travels in love",
    icon:"👩🏻‍🤝‍👨🏼",
    people:"2 people"
},
{
    id:1,
    title:"Family",
    disc:"A group of fun loving people",
    icon:"👨‍👩‍👦‍👦",
    people:"3-5 people"
},
{
    id:4,
    title:"Friends",
    disc:"A bunch of thrill seekers",
    icon:"👥",
    people:"5-10 people"
}
]

export default function People() {

    return (
   <div className="grid grid-cols-3 gap-5 mt-5">
  {
  SelectPeople.map((item) => (
    <div key={item.id} 
    onClick={()=>handleInputChange('PeopleOnTrip',item.people)}
    className="p-4 border rounded-lg hover:shadow-lg cursor-pointer">
      <h2 className="text-4xl">{item.icon}</h2>
      <h2 className="text-lg font-bold">{item.title}</h2>
      <h2 className="text-sm text-gray-500">{item.disc}</h2>
      <h2 className="text-sm text-gray-500">{item.people}</h2>
    </div>
  ))}
</div>
);
}