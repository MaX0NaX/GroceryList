namespace GroceryList.Data.Interfaces
{
    public interface IBaseRepository<TEntity> where TEntity : class 
    {
        IList<TEntity> GetAll();
        TEntity? FindById(ulong id);
        TEntity Add(TEntity entity);
        TEntity Update(TEntity entity);
        void Delete(ulong id);
    }
}
