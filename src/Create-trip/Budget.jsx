export const SelectBudget=[
    {
     id:1,
     title:"Cheap",
     disc:"Stay concious of cost",
     icon:"💵",
    },
    {
     id:2,
     title:"Moderate",
     disc:"Keep cost on average side",
     icon:"💰",
    },
    {
     id:3,
     title:"Luxury",
     disc:"Don't worry about cost",
     icon:"💸",
    },
]
export default function Budget() {

    return (
    <div className="grid grid-cols-3 gap-5 mt-5">
  {
  SelectBudget.map((item) => (
    <div key={item.id}
    onClick={()=>handleInputChange('BudgetofTrip',item.title)}
    className="p-4 border rounded-lg hover:shadow-lg cursor-pointer">
      <h2 className="text-4xl">{item.icon}</h2>
      <h2 className="text-lg font-bold">{item.title}</h2>
      <h2 className="text-sm text-gray-500">{item.disc}</h2>
    </div>
  ))}
</div>
);
}