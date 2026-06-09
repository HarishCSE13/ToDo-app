import React from 'react'

const SearchItem = ({search,setSearch}) => {
  return (
    <div>
       <form  onSubmit={(e) => e.preventDefault}>
       <div className='SearchL'> <label htmlFor="search">Search Items</label></div>
        <input type="text"
        className='searchForm'
                id='search'
                role='searchBox'
                placeholder='Search Items'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
        />


      </form>
      </div>
    
  )
}

export default SearchItem
