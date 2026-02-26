import React from 'react'

const CategoryFilter = ({categories,onFilter}) => {
  return (
    <>
        <div className='filter'>
            <h3>Filter By Category</h3>

            <select onChange={(e)=>onFilter(e.target.value)}>
                <option value="">All</option>
                {
                    categories.map(cat=>(
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))
                }
            </select>
        </div>
    </>
)
}

export default CategoryFilter