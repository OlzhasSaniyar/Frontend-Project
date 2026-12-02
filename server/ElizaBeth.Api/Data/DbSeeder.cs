using ElizaBeth.Api.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace ElizaBeth.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db)
    {
        if (!await db.Products.AnyAsync())
        {
            db.Products.AddRange(Products());
        }

        if (!await db.Forms.AnyAsync())
        {
            db.Forms.Add(PlaytestApplication());
        }

        await db.SaveChangesAsync();
    }

    private static Product Make(string category, string titleRu, string titleEn, string descriptionRu, string descriptionEn,
        string detailsRu, string detailsEn, decimal price, string imageUrl, int stock, double rating, int daysAgo) => new()
    {
        Category = category,
        TitleRu = titleRu,
        TitleEn = titleEn,
        DescriptionRu = descriptionRu,
        DescriptionEn = descriptionEn,
        DetailsRu = detailsRu,
        DetailsEn = detailsEn,
        Price = price,
        ImageUrl = imageUrl,
        Stock = stock,
        Rating = rating,
        CreatedAt = DateTime.UtcNow.AddDays(-daysAgo),
    };

    private static IEnumerable<Product> Products() =>
    [
        Make("apparel", "Футболка «ELIZA;BETH»", "ELIZA;BETH T-shirt",
            "Чёрная футболка с Элизабет и логотипом игры.", "Black T-shirt with Elizabeth and the game logo.",
            "100% хлопок, плотность 180 г/м². Принт шелкографией, не выцветает после стирки.", "100% cotton, 180 g/m². Screen printed, doesn't fade after washing.",
            6990m, "/images/characters/Elizabeth.png", 40, 4.8, 30),
        Make("apparel", "Худи «Absolver»", "Absolver hoodie",
            "Тёплое худи с боссом Absolver на спине.", "Warm hoodie with the Absolver boss on the back.",
            "Футер с начёсом, капюшон на шнурке, карман-кенгуру.", "Brushed fleece, drawstring hood, kangaroo pocket.",
            14990m, "/images/enemies/Absolver.png", 15, 4.9, 20),
        Make("print", "Постер «Элизабет»", "Elizabeth poster",
            "Постер А2 с артом главной героини.", "A2 poster with the main heroine's art.",
            "Матовая бумага 200 г/м², отправляется в тубусе.", "Matte paper 200 g/m², ships in a tube.",
            2990m, "/images/characters/ElizabethSmall.png", 60, 4.6, 45),
        Make("print", "Постер «TR-1»", "TR-1 poster",
            "Постер А2 с роботом TR-1 из первой локации.", "A2 poster with the TR-1 robot from the first area.",
            "Матовая бумага 200 г/м², отправляется в тубусе.", "Matte paper 200 g/m², ships in a tube.",
            2990m, "/images/enemies/TR-1.png", 60, 4.3, 44),
        Make("accessory", "Стикерпак «Враги»", "Enemies sticker pack",
            "Восемь виниловых стикеров с врагами из игры.", "Eight vinyl stickers with enemies from the game.",
            "Виниловые стикеры с ламинацией, размер 6–8 см.", "Laminated vinyl stickers, 6–8 cm.",
            1490m, "/images/enemies/SpikeBug.png", 120, 4.7, 12),
        Make("accessory", "Значок «Белая крыса»", "White Rat pin",
            "Металлический значок с эмалью.", "Metal enamel pin.",
            "Твёрдая эмаль, застёжка-бабочка, 3 см.", "Hard enamel, butterfly clutch, 3 cm.",
            990m, "/images/enemies/WhiteRat.png", 80, 4.5, 10),
        Make("accessory", "Кружка «Кофейная броня»", "Coffee Armor mug",
            "Керамическая кружка для долгих ночей разработки.", "Ceramic mug for long dev nights.",
            "Объём 350 мл, можно в посудомойку.", "350 ml, dishwasher safe.",
            3490m, "/images/armor/Coffee.png", 35, 4.4, 25),
        Make("accessory", "Брелок «Металлическая труба»", "Metal Pipe keychain",
            "Брелок в виде легендарного оружия.", "Keychain shaped like the legendary weapon.",
            "Акрил, двусторонняя печать, 5 см.", "Acrylic, double-sided print, 5 cm.",
            1290m, "/images/items/metalpipe.png", 0, 4.9, 5),
        Make("accessory", "Коврик для мыши «PushBot»", "PushBot mouse pad",
            "Большой коврик с роботом PushBot.", "Large mouse pad with PushBot.",
            "900×400 мм, прошитые края, резиновое основание.", "900×400 mm, stitched edges, rubber base.",
            4490m, "/images/enemies/PushBot.png", 20, 4.2, 8),
        Make("digital", "Саундтрек ELIZA;BETH", "ELIZA;BETH soundtrack",
            "Цифровой альбом с музыкой из игры.", "Digital album with the game's music.",
            "MP3 320 kbps и FLAC, ссылка приходит на почту после оплаты.", "MP3 320 kbps and FLAC, the link arrives by email after payment.",
            2490m, "/images/items/Light.png", 9999, 4.8, 3),
        Make("digital", "Цифровой артбук", "Digital artbook",
            "PDF с концептами персонажей, врагов и локаций.", "PDF with concepts of characters, enemies and locations.",
            "120 страниц, комментарии художников.", "120 pages, artist commentary.",
            3990m, "/images/armor/CyberNinja.png", 9999, 4.7, 2),
        Make("digital", "Набор поддержки разработки", "Supporter pack",
            "Поддержите разработку и получите имя в титрах.", "Support development and get your name in the credits.",
            "Имя в титрах, роль на Discord-сервере, доступ к закрытым плейтестам.", "Name in the credits, Discord role, access to closed playtests.",
            4990m, "/images/armor/SpecialAgent.png", 9999, 5.0, 1),
    ];

    private static PlaytestForm PlaytestApplication() => new()
    {
        Title = "Заявка на закрытый плейтест",
        Description = "Расскажите о себе, и мы пришлём ключ, когда начнётся следующий тест.",
        IsPublished = true,
        CreatedAt = DateTime.UtcNow,
        UpdatedAt = DateTime.UtcNow,
        Fields =
        [
            new FormField { Id = "f1", Label = "Ник в Discord", Type = "text", Required = true },
            new FormField { Id = "f2", Label = "Почта для ключа", Type = "email", Required = true },
            new FormField { Id = "f3", Label = "Сколько часов в неделю играете", Type = "number", Required = false },
            new FormField { Id = "f4", Label = "Любимый жанр", Type = "select", Required = true, Options = ["Метроидвания", "Soulslike", "Платформер", "Другое"] },
        ],
    };
}
