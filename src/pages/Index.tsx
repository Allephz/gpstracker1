import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Shield, Smartphone, Battery, Satellite, Clock, Phone, Mail, MapPinIcon } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/20">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">SecureTrack Pro</h1>
            <p className="text-lg opacity-90">Solusi Tracking GPS Container Terdepan</p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex justify-center items-center">
            <Card className="p-6 bg-white shadow-xl">
              <img 
                src="/photo/gpstracker1.png" 
                alt="GPS Container Tracking Device"
                className="w-full max-w-md h-auto rounded-lg"
              />
            </Card>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">GPS Container Tracker </CardTitle>
                  <Badge variant="secondary" className="text-lg px-3 py-1">Premium</Badge>
                </div>
                <CardDescription className="text-lg">
                  Perangkat tracking GPS profesional untuk keamanan dan monitoring container
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Satellite className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Real-time GPS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Anti-tamper</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Battery className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Baterai 30 hari</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <span className="font-semibold">App Mobile</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="bg-accent/50 p-4 rounded-lg">
                  <h3 className="font-bold text-xl mb-2 text-primary">Harga Khusus</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">Rp 2.750.000</span>
                    <span className="text-lg text-muted-foreground line-through">Rp 3.500.000</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Hemat 21% - Penawaran Terbatas!</p>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="flex gap-4">
  {/* Tombol WhatsApp */}
  <Button
    size="lg"
    className="flex-1"
    onClick={() => {
      const nomor = "6281271242009"; 
      const pesan = "Halo, saya ingin bertanya.";
      const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
      window.open(url, "_blank");
    }}
  >
    <Phone className="w-5 h-5 mr-2" />
    Hubungi Sekarang
  </Button>
             <Button
  variant="outline"
  size="lg"
  className="flex-1"
  onClick={() => {
    const email = "akunkeick@gmail.com"; // ganti alamat email
    const subject = "Permintaan Informasi";
    const body = "Halo, saya ingin menanyakan tentang produk Anda.";
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  }}
>
  <Mail className="w-5 h-5 mr-2" />
  Email Kami
</Button>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-xl">Tentang GPS Container Tracker </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong>GPS Container Tracker</strong> adalah solusi tracking terdepan yang dirancang khusus untuk 
                monitoring dan keamanan container. Perangkat ini menggunakan teknologi GPS mutakhir dengan akurasi tinggi 
                dan konektivitas 4G LTE yang memastikan data real-time selalu tersedia.
              </p>
              <p>
                Dengan desain yang tahan cuaca dan anti-tamper, GPS Container Tracker memberikan perlindungan maksimal terhadap container 
                Anda. Sistem monitoring 24/7 memungkinkan Anda melacak lokasi, status, dan kondisi container dari mana saja 
                melalui aplikasi mobile atau web dashboard.
              </p>
              <p>
                Dilengkapi dengan baterai lithium-ion berkapasitas 10.000mAh, perangkat ini dapat beroperasi hingga 30 hari 
                tanpa pengisian ulang. Fitur geo-fence dan alert otomatis memberikan notifikasi instan jika terjadi 
                pergerakan tidak authorized atau gangguan pada container.
              </p>
              <p>
                <strong>GPS Container Tracker</strong> telah dipercaya oleh berbagai perusahaan logistics, shipping, dan warehouse 
                management di seluruh Indonesia untuk mengoptimalkan keamanan dan efisiensi operasional mereka.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Specifications */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-xl">Spesifikasi Lengkap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-primary">Spesifikasi Teknis</h4>
                <ul className="space-y-2 text-sm">
                  <li><strong>Dimensi:</strong> 120mm × 65mm × 35mm</li>
                  <li><strong>Berat:</strong> 380 gram</li>
                  <li><strong>GPS:</strong> 50-channel GPS/GLONASS</li>
                  <li><strong>Akurasi:</strong> 2.5m CEP (50%)</li>
                  <li><strong>Konektivitas:</strong> 4G LTE/3G/2G</li>
                  <li><strong>Baterai:</strong> Li-ion 10,000mAh</li>
                  <li><strong>Tahan Air:</strong> IP67</li>
                  <li><strong>Suhu Operasi:</strong> -30°C hingga +70°C</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-primary">Fitur Unggulan</h4>
                <ul className="space-y-2 text-sm">
                  <li>✓ Real-time tracking 24/7</li>
                  <li>✓ Geo-fence alert</li>
                  <li>✓ Vibration detection</li>
                  <li>✓ Temperature monitoring</li>
                  <li>✓ Route history up to 1 year</li>
                  <li>✓ Multiple user access</li>
                  <li>✓ SOS emergency button</li>
                  <li>✓ Web & mobile app</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Applications */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-xl">Aplikasi Penggunaan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                <h4 className="font-semibold mb-2">Container Shipping</h4>
                <p className="text-sm text-muted-foreground">Monitoring container selama perjalanan laut dan darat</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <Shield className="w-12 h-12 text-primary mx-auto mb-2" />
                <h4 className="font-semibold mb-2">Warehouse Security</h4>
                <p className="text-sm text-muted-foreground">Keamanan container di area penyimpanan</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <Clock className="w-12 h-12 text-primary mx-auto mb-2" />
                <h4 className="font-semibold mb-2">Logistics Management</h4>
                <p className="text-sm text-muted-foreground">Optimasi rute dan jadwal pengiriman</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="mt-8 bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="text-xl">Kontak Person</CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Hubungi tim sales kami untuk konsultasi dan penawaran khusus
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Sales Manager</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-sm">??</span>
                    </div>
                    <div>
                      <p className="font-semibold">nama orang</p>
                      <p className="text-sm opacity-80">Senior Sales Executive</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-13">
                    <Phone className="w-4 h-4" />
                    <span>08123456789</span>
                  </div>
                  <div className="flex items-center gap-2 ml-13">
                    <Mail className="w-4 h-4" />
                    <span>bdadba@gmail.com</span>
                  </div>
                </div>
              </div>  
              
              <div>
                <h4 className="font-semibold mb-3">Technical Support</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-sm">??</span>
                    </div>
                    <div>
                      <p className="font-semibold">nama orang</p>
                      <p className="text-sm opacity-80">Technical Specialist</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-13">
                    <Phone className="w-4 h-4" />
                    <span> 081234567</span>
                  </div>
                  <div className="flex items-center gap-2 ml-13">
                    <Mail className="w-4 h-4" />
                    <span>blabla@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
            
            <Separator className="bg-primary-foreground/20" />
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <MapPinIcon className="w-5 h-5" />
                <span className="font-semibold">Kantor Pusat</span>
              </div>
              <p className="text-sm opacity-80">
                cikarang utara, PT...<br />
                Buka: Senin - Jumat, 08:00 - 22:00 WIB
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
