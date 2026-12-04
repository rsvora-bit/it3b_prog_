using System.Text;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace WpfApp1
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        public int Pocet = 0;


        private void vykresliVystup()
        {
            if (checkHvezda.IsChecked == true)
            {
                txtVystup.Text = "Hodnocení: ";
                for (int i = 0; i < Pocet; i++)
                    txtVystup.Text += "★";
            }
            else
            {
                txtVystup.Text = "Hodnocení: " + Pocet;
            }
        }

        private void btnPlus_Click(object sender, RoutedEventArgs e)
        {
            Pocet++;
            if (Pocet > 10)
                Pocet = 10;

            vykresliVystup();
        }

        private void btnMinus_Click(object sender, RoutedEventArgs e)
        {
            Pocet--;
            if (Pocet < 0)
                Pocet = 0;

            vykresliVystup();
        }

        private void checkHvezda_Checked(object sender, RoutedEventArgs e)
        {
            
        }
    }
}