//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Text;
//using System.Threading.Tasks;
//using Data;
//using Data.DatabaseContext;

//    namespace TestStage
//{
//    public class Test
//    {
//        public static void TestDB()
//        {

//            var context = new OnlineStoreDBContext();

//            context.Database.EnsureCreated();//it create a new db, if it does not exist

//            List<Customer> customers = new List<Customer>() {

//             new Customer { Name = "amazingcodeverse", Email = "amazingcodeverse@youtube.com" },
//             new Customer { Name = "amazingcodeverse2", Email = "amazingcodeverse2@youtube.com" },
//             new Customer { Name = "amazingcodeverse3", Email = "amazingcodeverse3@youtube.com" },

//            };


//            context.Customers.AddRange(customers);

//            List<Item> items = new List<Item>
//            {

//         new Item { Name = "item 0", Quantity = 10, Price = 100 },
//         new Item { Name = "item 1", Quantity = 6, Price = 200 },
//         new Item { Name = "item 2", Quantity = 3, Price = 300 },
//         new Item { Name = "item 3", Quantity = 2, Price = 400 }
//            };

//            context.Items.AddRange(items);

//            context.SaveChanges();
//        }
//    }

//}
