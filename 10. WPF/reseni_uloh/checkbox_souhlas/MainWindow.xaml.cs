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

        private void Button_Click(object sender, RoutedEventArgs e)
        {
            if (checkSouhlas.IsChecked == true) {
                txtVystup.Text = $"Formulář pro {txtJmeno.Text} úspěšně odeslán.";
                txtJmeno.IsEnabled = false;
            } else {
                txtVystup.Text = "Souhlas je povinný.";
            }
        }

        private void checkSouhlas_Checked(object sender, RoutedEventArgs e)
        {
            btnOdeslat.IsEnabled = true;
            checkSouhlas.IsEnabled = false;
        }
    }
}
