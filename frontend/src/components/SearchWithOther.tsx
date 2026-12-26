
interface SearchOtherProps {
    search : string ;
    category : string ;
    setSearch : (value : string) => void ;
    setCategory : (value : string) => void ;
    onResearch : () => Promise<void>
}

const SearchOtherRecipe = ({ search , category , setCategory , setSearch , onResearch} : SearchOtherProps) => {

    return (
        <>
           <input
                type="text"
                placeholder="Rechercher une recette..."
                value={search}
                 onChange={(e) => setSearch(e.target.value)}
           />

           <select
                   value={category}
                   onChange={(e) => setCategory(e.target.value)}
            >
                    <option value="">Toutes les catégories</option>
                    <option value="1">Entrée</option>
                    <option value="2">Plat</option>
                    <option value="3">Dessert</option>
                    <option value="4">Boisson</option>
                    <option value="5">Apéro</option>
            </select>

            <button onClick={onResearch}>
              Rechercher-Avec-Filtre
            </button>
        </>
    )

}

export default SearchOtherRecipe ;